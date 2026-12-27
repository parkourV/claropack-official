const BODY_LIMIT = 8192
const WINDOW_SECONDS = 900
const CLIENT_LIMIT = 8
const GLOBAL_LIMIT = 120

const encoder = new TextEncoder()
const uuidV4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i
const inquiryTypes = new Set(['Bulk Order', 'Sample Request', 'Customization / OEM'])
const lengths = {
  name: 100, email: 160, country: 90, company: 120, quantity: 60,
  message: 1500, inquiry_type: 40, category: 80, model: 100, source: 120,
}
const fields = new Set([...Object.keys(lengths), 'request_id', 'website'])
const forbiddenCharacters = /[\x00-\x08\x0B-\x1F\x7F-\x9F\p{Cs}]/u
const schemaKeys = new WeakMap()

const schema = [
  `CREATE TABLE IF NOT EXISTS inquiries (
    request_id TEXT NOT NULL PRIMARY KEY,
    created_at TEXT NOT NULL,
    fingerprint TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    country TEXT NOT NULL,
    company TEXT NOT NULL,
    quantity TEXT NOT NULL,
    message TEXT NOT NULL,
    inquiry_type TEXT NOT NULL,
    category TEXT NOT NULL,
    model TEXT NOT NULL,
    source TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS inquiry_rate_events (
    request_id TEXT NOT NULL PRIMARY KEY,
    window INTEGER NOT NULL,
    client_key TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS inquiry_rate_window_client ON inquiry_rate_events (window, client_key)`,
  `CREATE TABLE IF NOT EXISTS inquiry_rate_secret (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    key BLOB NOT NULL
  )`,
  `INSERT INTO inquiry_rate_secret (id, key) VALUES (1, randomblob(32)) ON CONFLICT(id) DO NOTHING`,
  `SELECT key FROM inquiry_rate_secret WHERE id = 1`,
]

const admitInquiry = `INSERT INTO inquiry_rate_events (request_id, window, client_key)
  SELECT ?1, ?2, ?3
  WHERE NOT EXISTS (SELECT 1 FROM inquiries WHERE request_id = ?1)
    AND (SELECT COUNT(*) FROM inquiry_rate_events WHERE window = ?2 AND client_key = ?3) < ?4
    AND (SELECT COUNT(*) FROM inquiry_rate_events WHERE window = ?2) < ?5
  ON CONFLICT(request_id) DO NOTHING`

const saveInquiry = `INSERT INTO inquiries (
    request_id, created_at, fingerprint, name, email, country, company, quantity,
    message, inquiry_type, category, model, source
  )
  SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13
  WHERE EXISTS (SELECT 1 FROM inquiry_rate_events WHERE request_id = ?1 AND window = ?14 AND client_key = ?15)
  ON CONFLICT(request_id) DO NOTHING`

function failure(status, error, headers) {
  return reply(status, {ok: false, error}, headers)
}

function reply(status, body, headers) {
  return Response.json(body, {
    status,
    headers: {'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers},
  })
}

function allowedOrigin(request) {
  const {origin, protocol, hostname, port} = new URL(request.url)
  return request.headers.get('Origin') === origin && protocol === 'https:' && !port &&
    (hostname === 'claropack.com' || hostname === 'www.claropack.com' ||
      /^(?:[a-z0-9-]+\.)?claropack-official\.pages\.dev$/.test(hostname))
}

async function readJson(request) {
  if (!request.body) return failure(400, 'invalid_input')
  const reader = request.body.getReader()
  const bytes = new Uint8Array(BODY_LIMIT)
  let size = 0
  try {
    for (;;) {
      const {done, value} = await reader.read()
      if (done) break
      if (size + value.byteLength > BODY_LIMIT) {
        reader.cancel().catch(() => {})
        return failure(413, 'too_large')
      }
      bytes.set(value, size)
      size += value.byteLength
    }
    return JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes.subarray(0, size)))
  } catch {
    return failure(400, 'invalid_input')
  } finally {
    reader.releaseLock()
  }
}

function normalizedInquiry(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      Object.keys(input).some(field => !fields.has(field)) ||
      typeof input.request_id !== 'string' || !uuidV4.test(input.request_id)) return

  const inquiry = {}
  for (const [field, maxLength] of Object.entries(lengths)) {
    const value = Object.hasOwn(input, field) ? input[field] : ''
    if (typeof value !== 'string' || value.length > maxLength) return
    const text = field === 'message' ? value.replace(/\r\n?/g, '\n') : value
    if (forbiddenCharacters.test(text) || (field !== 'message' && /[\t\n]/.test(text))) return
    inquiry[field] = text.trim()
  }

  const email = inquiry.email
  const local = email.split('@', 1)[0]
  if (!inquiry.name || (!inquiry.message && !inquiry.model) || !emailPattern.test(email) ||
      local.length > 64 || local.startsWith('.') || local.endsWith('.') || local.includes('..') ||
      (inquiry.inquiry_type && !inquiryTypes.has(inquiry.inquiry_type))) return

  return inquiry
}

function hex(bytes) {
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('')
}

function rateKey(database) {
  if (!schemaKeys.has(database)) {
    const pending = (async () => {
      const results = await database.batch(schema.map(query => database.prepare(query)))
      if (results.some(result => !result.success)) throw new Error('Database initialization failed')
      const key = results.at(-1).results[0].key
      return crypto.subtle.importKey('raw', new Uint8Array(key), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign'])
    })()
    schemaKeys.set(database, pending)
    pending.catch(() => schemaKeys.delete(database))
  }
  return schemaKeys.get(database)
}

async function storeInquiry(database, request, requestId, inquiry) {
  const key = await rateKey(database)
  const now = Date.now()
  const window = Math.floor(now / (1000 * WINDOW_SECONDS))
  const address = request.headers.get('CF-Connecting-IP') || 'unavailable'
  const [clientKey, fingerprint] = await Promise.all([
    crypto.subtle.sign('HMAC', key, encoder.encode(`${window}:${address}`)).then(hex),
    crypto.subtle.digest('SHA-256', encoder.encode(JSON.stringify(inquiry))).then(hex),
  ])

  // Admission and the inquiry commit together, so retries and concurrent requests share the same quota.
  const results = await database.batch([
    database.prepare('DELETE FROM inquiry_rate_events WHERE window < ?').bind(window),
    database.prepare(admitInquiry).bind(requestId, window, clientKey, CLIENT_LIMIT, GLOBAL_LIMIT),
    database.prepare(saveInquiry).bind(requestId, new Date(now).toISOString(), fingerprint,
      ...Object.values(inquiry), window, clientKey),
    database.prepare('SELECT fingerprint FROM inquiries WHERE request_id = ?').bind(requestId),
  ])
  if (results.some(result => !result.success)) throw new Error('Database write failed')

  const saved = results[3].results[0]
  if (!saved) {
    const retryAfter = WINDOW_SECONDS - Math.floor(now / 1000) % WINDOW_SECONDS
    return failure(429, 'rate_limited', {'Retry-After': String(retryAfter)})
  }
  if (saved.fingerprint !== fingerprint) return failure(409, 'conflict')
  return reply(results[2].meta.changes ? 201 : 200, {ok: true, request_id: requestId})
}

export async function onRequest({request, env}) {
  if (request.method !== 'POST') return failure(405, 'method_not_allowed', {'Allow': 'POST'})
  if (!allowedOrigin(request)) return failure(403, 'forbidden')

  const type = request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase()
  const encoding = request.headers.get('Content-Encoding')?.trim().toLowerCase()
  if (type !== 'application/json' || (encoding && encoding !== 'identity')) {
    return failure(415, 'unsupported_media_type')
  }
  const length = request.headers.get('Content-Length')
  if (length !== null && !/^\d+$/.test(length)) return failure(400, 'invalid_input')
  if (Number(length) > BODY_LIMIT) return failure(413, 'too_large')

  const body = await readJson(request)
  if (body instanceof Response) return body
  const inquiry = normalizedInquiry(body)
  if (!inquiry) return failure(400, 'invalid_input')

  const requestId = body.request_id.toLowerCase()
  if (Object.hasOwn(body, 'website')) {
    if (typeof body.website !== 'string' || body.website.length > 300) return failure(400, 'invalid_input')
    if (body.website.trim()) return reply(201, {ok: true, request_id: requestId})
  }

  const database = env?.CLAROPACK_DB
  if (!database) return failure(503, 'unavailable')
  try {
    return await storeInquiry(database, request, requestId, inquiry)
  } catch {
    return failure(503, 'unavailable')
  }
}
