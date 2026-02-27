const getHeader = (headers, key) => {
  if (!headers) return undefined
  return headers[key] || headers[key.toLowerCase()] || headers[key.toUpperCase()]
}

exports.handler = async (event) => {
  const ip =
    getHeader(event.headers, 'x-nf-client-connection-ip') ||
    getHeader(event.headers, 'client-ip') ||
    getHeader(event.headers, 'x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'

  const userAgent = getHeader(event.headers, 'user-agent') || 'unknown'
  const referer = getHeader(event.headers, 'referer') || getHeader(event.headers, 'referrer') || 'direct'

  console.log(
    JSON.stringify({
      type: 'visit',
      timestamp: new Date().toISOString(),
      ip,
      userAgent,
      referer,
    }),
  )

  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ok: true }),
  }
}
