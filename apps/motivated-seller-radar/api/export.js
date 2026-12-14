export default async function handler(req, res) {
  const tenantId = process.env.RADAR_TENANT_ID || ''
  const url = process.env.RADAR_SUPABASE_URL || ''
  const key = process.env.RADAR_SUPABASE_SERVICE_KEY || ''
  if (!tenantId || !url || !key) return res.status(500).json({ error: 'Missing Radar config' })

  const { q = '', minScore = '0', minValue = '0' } = req.query
  const f = [`tenant_id=eq.${tenantId}`]
  const score = parseInt(minScore, 10)
  const value = parseInt(minValue, 10)
  if (score > 0) f.push(`score=gte.${score}`)
  if (value > 0) f.push(`listings.fcv=gte.${value}`)
  if (q) f.push(`listings.or=(address.ilike.*${encodeURIComponent(q)}*,apn.ilike.*${encodeURIComponent(q)}*)`)
  const base = f.join('&')

  const headers = { apikey: key, Authorization: `Bearer ${key}` }
  const cols = 'score,score_reason,status,listing_id,listings(id,address,city,state,zip,absentee_owner,apn,last_sale_price,last_sale_date,fcv)'
  const pageSize = 1000
  const pages = 5 // export cap: 5,000 rows (inside serverless response limits)
  try {
    const reqs = []
    for (let i = 0; i < pages; i++) {
      reqs.push(fetch(`${url}/rest/v1/leads?select=${cols}&${base}&order=score.desc&limit=${pageSize}&offset=${i * pageSize}`, { headers }))
    }
    const ress = await Promise.all(reqs)
    for (const r of ress) {
      if (!r.ok) return res.status(r.status).json({ error: `Supabase ${r.status}` })
    }
    const rows = (await Promise.all(ress.map((r) => r.json()))).flat()

    const esc = (v) => {
      if (v == null) return ''
      const s = String(v)
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
    }
    const header = ['score', 'status', 'apn', 'address', 'city', 'state', 'zip', 'last_sale_price', 'last_sale_date', 'fcv', 'est_equity', 'absentee_owner', 'score_reason']
    const lines = [header.join(',')]
    for (const l of rows) {
      const lst = l.listings || {}
      const lsp = Number(lst.last_sale_price)
      const fcv = Number(lst.fcv)
      const equity = lsp > 0 && fcv > 0 ? fcv - lsp : ''
      lines.push([
        l.score, l.status, lst.apn, lst.address, lst.city, lst.state, lst.zip,
        lst.last_sale_price, lst.last_sale_date, lst.fcv, equity, lst.absentee_owner, l.score_reason,
      ].map(esc).join(','))
    }
    const csv = lines.join('\r\n')
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', 'attachment; filename="radar-leads.csv"')
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).send(csv)
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
}
