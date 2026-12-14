export default async function handler(req, res) {
  const tenantId = process.env.RADAR_TENANT_ID || ''
  const url = process.env.RADAR_SUPABASE_URL || ''
  const key = process.env.RADAR_SUPABASE_SERVICE_KEY || ''
  if (!tenantId || !url || !key) return res.status(500).json({ error: 'Missing Radar config' })

  const limit = Math.min(Math.max(parseInt(req.query.limit) || 50, 1), 200)
  const headers = { apikey: key, Authorization: `Bearer ${key}` }
  const cols = 'id,kind,value,captured_at,listings(id,address,city,state,zip,apn,fcv,leads(tenant_id,score,status))'
  try {
    const r = await fetch(
      `${url}/rest/v1/signals?select=${cols}&listings.leads.tenant_id=eq.${tenantId}&order=captured_at.desc&limit=${limit}`,
      { headers },
    )
    if (!r.ok) return res.status(r.status).json({ error: `Supabase ${r.status}` })
    const rows = await r.json()
    const signals = (rows ?? []).map((s) => {
      const l = s.listings ?? {}
      const lead = Array.isArray(l.leads) && l.leads.length ? l.leads[0] : {}
      return {
        id: s.id, kind: s.kind, value: s.value, captured_at: s.captured_at,
        address: l.address ?? null, city: l.city ?? null, state: l.state ?? null,
        zip: l.zip ?? null, apn: l.apn ?? null, fcv: l.fcv ?? null,
        score: lead.score ?? null, status: lead.status ?? null,
      }
    })
    res.setHeader('Cache-Control', 'no-store')
    res.status(200).json({ signals })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
}
