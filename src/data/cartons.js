export function reviewRim([,rim,,dimensions]) {
  if (!/^\d+ mm$/.test(rim) || !/^\d+ × /.test(dimensions)) return ''
  const first = dimensions.split(' ')[0] + ' mm'
  return first === rim ? '' : 'Listed rim ' + rim + ', first dimension ' + first + '. Confirm the drawing before matching a lid.'
}

export function orderSize(value) {
  const text = String(value ?? '').trim()
  if (!/^(?:[1-9]\d{0,8}|[1-9]\d{0,2}(?:,\d{3}){1,2})$/.test(text)) return null
  return Number(text.replaceAll(',', ''))
}

export function cartonPlan(quantity, pack) {
  const target = orderSize(quantity)
  const count = orderSize(pack?.replace(/ pcs$/, ''))
  if (!target || !count) return null
  const cartons = Math.ceil(target / count)
  return {cartons, units:count * cartons, extra:count * cartons - target}
}
