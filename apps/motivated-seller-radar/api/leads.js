export default async function handler(req, res) {
  const tenantId = process.env.RADAR_TENANT_ID || ''
  const url = process.env.RADAR_SUPABASE_URL || ''
  const key = process.env.RADAR_SUPABASE_SERVICE_KEY || ''
  if (!tenantId || !url || !key) return res.status(500).json({ error: 'Missing Radar config' })

  const { sort = 'score', limit = '100', page = '1', q = '', minScore = '0', minValue = '0' } = req.query
  const lim = Math.min(Math.max(parseInt(limit) || 100, 1), 200)
  const offset = (Math.max(parseInt(page) || 1, 1) - 1) * lim
  const orderBy = sort === 'created' ? 'created_at.desc' : 'score.desc'

  const f = [`tenant_id=eq.${tenantId}`]
  const score = parseInt(minScore, 10)
  const value = parseInt(minValue, 10)
  if (score > 0) f.push(`score=gte.${score}`)
  if (value > 0) f.push(`listings.fcv=gte.${value}`)
  if (q) f.push(`listings.or=(address.ilike.*${encodeURIComponent(q)}*,apn.ilike.*${encodeURIComponent(q)}*)`)
  const base = f.join('&')

  const headers = { apikey: key, Authorization: `Bearer ${key}` }
  const cols = 'id,score,score_reason,status,listing_id,listings(id,address,city,state,zip,absentee_owner,apn,last_sale_price,last_sale_date,fcv)'
  try {
    const r = await fetch(`${url}/rest/v1/leads?select=${cols}&${base}&order=${orderBy}&limit=${lim}&offset=${offset}`, { headers })
    if (!r.ok) return res.status(r.status).json({ error: `Supabase ${r.status}` })
    const rows = await r.json()
    const leads = (rows ?? []).map((l) => ({
      id: l.id, score: l.score, score_reason: l.score_reason, status: l.status,
      ...l.listings, listing_id: l.listing_id,
    }))
    const c = await fetch(`${url}/rest/v1/leads?select=id,listings(id)&${base}&limit=1`, { headers: { ...headers, Prefer: 'count=exact' } })
    const total = parseInt((c.headers.get('content-range') || '').split('/')[1] || '0', 10)
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).json({ leads, total })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
}
