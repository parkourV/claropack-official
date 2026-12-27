import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {DatabaseSync} from 'node:sqlite'
import test from 'node:test'
import {onRequest} from '../functions/api/inquiries.js'

const site = 'https://claropack.com'
const example = {
  name: '  Test Buyer  ', email: 'buyer@example.com', country: 'Canada', company: 'Example Café',
  quantity: '20,000 pcs', message: '1000 mL cups\r\nClear. O’Connor',
  inquiry_type: 'Bulk Order', category: 'pet', model: 'CP-1000', source: 'pet-cold-cups', website: '',
}

function d1(t) {
  const sqlite = new DatabaseSync(':memory:')
  t.after(() => sqlite.close())
  const binding = {
    prepare(query) {
      return {query, values: [], bind(...values) { return {query, values} }}
    },
    async batch(statements) {
      sqlite.exec('BEGIN')
      try {
        const results = statements.map(({query, values}) => {
          const stmt = sqlite.prepare(query)
          const numbered = /\?\d/.test(query)
          const args = numbered ? [Object.fromEntries(values.map((value, i) => [`?${i + 1}`, value]))] : values
          if (/^SELECT\b/.test(query)) {
            const results = stmt.all(...args).map(row => Object.fromEntries(Object.entries(row).map(
              ([name, value]) => [name, value instanceof Uint8Array ? Array.from(value) : value],
            )))
            return {success: true, meta: {changes: 0}, results}
          }
          return {success: true, meta: {changes: stmt.run(...args).changes}, results: []}
        })
        sqlite.exec('COMMIT')
        return results
      } catch (error) {
        sqlite.exec('ROLLBACK')
        throw error
      }
    },
  }
  return {sqlite, binding}
}

function contact(overrides) {
  return {...example, request_id: crypto.randomUUID(), ...overrides}
}

function request(payload, {host = site, origin = host, method = 'POST', headers, raw, ip = '192.0.2.10'} = {}) {
  const requestHeaders = new Headers({'Content-Type': 'application/json', ...headers})
  if (origin !== null) requestHeaders.set('Origin', origin)
  if (ip !== null) requestHeaders.set('CF-Connecting-IP', ip)
  const body = method === 'GET' || method === 'HEAD' ? undefined : raw ?? JSON.stringify(payload)
  return new Request(`${host}/api/inquiries`, {method, headers: requestHeaders, body, duplex: 'half'})
}

function invoke(binding, payload, options) {
  return onRequest({request: request(payload, options), env: {CLAROPACK_DB: binding}})
}

async function expectFailure(response, status, error) {
  assert.equal(response.status, status)
  assert.deepEqual(await response.json(), {ok: false, error})
}

test('Pages invokes the function only on the inquiry endpoint', async () => {
  const routes = JSON.parse(await readFile(new URL('../public/_routes.json', import.meta.url), 'utf8'))
  assert.deepEqual(routes, {version: 1, include: ['/api/inquiries', '/api/inquiries/'], exclude: []})
})

test('fresh database auto-initializes and stores only bound inquiry fields', async t => {
  const {binding, sqlite} = d1(t)
  const payload = contact({company: "Cafe d'Angelo; DROP TABLE inquiries;--"})
  const response = await invoke(binding, payload)
  assert.equal(response.status, 201)
  assert.equal(response.headers.get('Cache-Control'), 'no-store')
  assert.deepEqual(await response.json(), {ok: true, request_id: payload.request_id})
  const row = sqlite.prepare('SELECT * FROM inquiries').get()
  assert.equal(row.name, 'Test Buyer')
  assert.equal(row.company, payload.company)
  assert.equal(row.message, payload.message.replace('\r\n', '\n'))
  assert.equal(row.inquiry_type, payload.inquiry_type)
  assert.equal(row.category, payload.category)
  assert.equal(row.model, payload.model)
  assert.equal(row.source, payload.source)
  assert.ok(!Object.hasOwn(row, 'website'))
  assert.ok(!Object.hasOwn(row, 'ip'))
  const rate = sqlite.prepare('SELECT * FROM inquiry_rate_events').get()
  assert.match(rate.client_key, /^[a-f0-9]{64}$/)
  assert.ok(!Object.values(rate).includes('192.0.2.10'))
})

test('normalized replays are idempotent and a changed payload conflicts', async t => {
  const {binding, sqlite} = d1(t)
  const payload = contact()
  const response = await Promise.all([invoke(binding, payload), invoke(binding, payload), invoke(binding, payload)])
  assert.deepEqual(response.map(result => result.status).sort(), [200, 200, 201])
  assert.equal((await invoke(binding, {...payload, name: payload.name.trim()})).status, 200)
  await expectFailure(await invoke(binding, {...payload, company: 'Other'}), 409, 'conflict')
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiries').get().n, 1)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiry_rate_events').get().n, 1)
})

test('requires an allowed HTTPS same-origin POST and has no public read', async t => {
  const {binding, sqlite} = d1(t)
  for (const method of ['GET', 'PUT', 'OPTIONS']) {
    const response = await invoke(binding, contact(), {method})
    assert.equal(response.headers.get('Allow'), 'POST')
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), null)
    await expectFailure(response, 405, 'method_not_allowed')
  }
  for (const options of [
    {origin: null}, {origin: 'null'}, {origin: 'https://example.com'},
    {host: 'http://claropack.com'}, {host: 'https://claropack.com:9443'},
    {host: 'https://other-project.pages.dev'}, {host: 'https://claropack.pages.dev.evil.test'},
  ]) {
    await expectFailure(await invoke(binding, contact(), options), 403, 'forbidden')
  }
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM sqlite_master').get().n, 0)
  for (const host of ['https://www.claropack.com', 'https://claropack-official.pages.dev', 'https://some-preview.claropack-official.pages.dev']) {
    assert.equal((await invoke(binding, contact(), {host})).status, 201)
  }
})

test('rejects malformed JSON, invalid UTF-8 and invalid field data', async t => {
  const {binding, sqlite} = d1(t)
  for (const payload of [null, [], 0, 'test', contact({extra: 'value'}), contact({name: ' '}),
    contact({email: 'unqualified@localhost'}), contact({email: 'buyer..team@example.com'}),
    contact({request_id: 'not-a-uuid'}), contact({quantity: 1000}), contact({country: null}),
    contact({name: 'a'.repeat(101)}), contact({source: 'home\nproducts'}),
    contact({model: '', message: ''}), contact({message: '\x00'}), contact({message: '\uD800'}),
    contact({inquiry_type: 'Other'}), contact({website: ['filled']}),
  ]) await expectFailure(await invoke(binding, payload), 400, 'invalid_input')
  await expectFailure(await invoke(binding, undefined, {raw: '{'}), 400, 'invalid_input')
  await expectFailure(await invoke(binding, undefined, {raw: new Uint8Array([0xc3, 0x28])}), 400, 'invalid_input')
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM sqlite_master').get().n, 0)
  assert.equal((await invoke(binding, {request_id: crypto.randomUUID(), name: 'Buyer', email: 'a@example.com', model: 'CP-1'})).status, 201)
})

test('bounds the declared and streamed JSON size and requires JSON media type', async t => {
  const {binding, sqlite} = d1(t)
  await expectFailure(await invoke(binding, contact(), {headers: {'Content-Type': 'text/plain'}}), 415, 'unsupported_media_type')
  await expectFailure(await invoke(binding, contact(), {headers: {'Content-Encoding': 'gzip'}}), 415, 'unsupported_media_type')
  await expectFailure(await invoke(binding, contact(), {headers: {'Content-Length': 'bad'}}), 400, 'invalid_input')
  await expectFailure(await invoke(binding, contact(), {headers: {'Content-Length': '8193'}}), 413, 'too_large')
  const stream = new ReadableStream({start(controller) {
    controller.enqueue(new Uint8Array(4096))
    controller.enqueue(new Uint8Array(4097))
    controller.close()
  }})
  await expectFailure(await invoke(binding, undefined, {raw: stream, headers: {'Content-Length': '12'}}), 413, 'too_large')
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM sqlite_master').get().n, 0)
})

test('honeypot accepts the response format without writing a row', async t => {
  const {binding, sqlite} = d1(t)
  const payload = contact({website: 'https://example.com'})
  const response = await invoke(binding, payload)
  assert.equal(response.status, 201)
  assert.deepEqual(await response.json(), {ok: true, request_id: payload.request_id})
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM sqlite_master').get().n, 0)
})

test('per-client quotas are atomic, expire and do not block replays', async t => {
  const {binding, sqlite} = d1(t)
  const time = 900000 * 1000 + 1000
  const clock = t.mock.method(Date, 'now', () => time)
  const first = contact()
  assert.equal((await invoke(binding, first)).status, 201)
  const responses = await Promise.all(Array.from({length: 10}, () => invoke(binding, contact())))
  assert.equal(responses.filter(response => response.status === 201).length, 7)
  const rejected = responses.filter(response => response.status === 429)
  assert.equal(rejected.length, 3)
  assert.equal(rejected[0].headers.get('Retry-After'), '899')
  await expectFailure(rejected[0], 429, 'rate_limited')
  assert.equal((await invoke(binding, first)).status, 200)
  assert.equal((await invoke(binding, contact(), {ip: '192.0.2.11'})).status, 201)
  const oldKey = sqlite.prepare('SELECT client_key FROM inquiry_rate_events WHERE request_id = ?').get(first.request_id).client_key

  clock.mock.mockImplementation(() => time + 900000)
  const next = contact()
  assert.equal((await invoke(binding, next)).status, 201)
  assert.equal((await invoke(binding, first)).status, 200)
  const events = sqlite.prepare('SELECT * FROM inquiry_rate_events').all()
  assert.equal(events.length, 1)
  assert.equal(events[0].request_id, next.request_id)
  assert.notEqual(events[0].client_key, oldKey)
})

test('global quota blocks excess submissions across distinct clients', async t => {
  const {binding, sqlite} = d1(t)
  t.mock.method(Date, 'now', () => 900000 * 1000 + 1000)
  const responses = await Promise.all(Array.from({length: 121}, (_, i) => invoke(binding, contact(), {ip: `192.0.2.${i + 1}`})))
  assert.equal(responses.filter(response => response.status === 201).length, 120)
  assert.equal(responses.filter(response => response.status === 429).length, 1)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiries').get().n, 120)
})

test('missing binding and failed initialization return a generic failure with a safe retry', async t => {
  await expectFailure(await invoke(undefined, contact()), 503, 'unavailable')
  const {binding} = d1(t)
  const original = binding.batch
  const payload = contact()
  binding.batch = async () => { throw new Error('Synthetic SQL failure') }
  await expectFailure(await invoke(binding, payload), 503, 'unavailable')
  binding.batch = original
  assert.equal((await invoke(binding, payload)).status, 201)
})

test('failed write rolls back admission and an ambiguous commit is safe to retry', async t => {
  const {binding, sqlite} = d1(t)
  assert.equal((await invoke(binding, contact())).status, 201)
  const payload = contact()
  const original = binding.batch
  binding.batch = statements => original([...statements, binding.prepare('SELECT * FROM missing_table')])
  await expectFailure(await invoke(binding, payload), 503, 'unavailable')
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiries').get().n, 1)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiry_rate_events').get().n, 1)

  binding.batch = async statements => {
    await original(statements)
    throw new Error('Synthetic lost response after commit')
  }
  await expectFailure(await invoke(binding, payload), 503, 'unavailable')
  binding.batch = original
  assert.equal((await invoke(binding, payload)).status, 200)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiries').get().n, 2)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiry_rate_events').get().n, 2)
})
