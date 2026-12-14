import express from 'express'
import { readFileSync, existsSync, readdirSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const products = JSON.parse(readFileSync(join(__dirname, 'products.json'), 'utf8')).filter(p => p.product_id)

const byHost = new Map()
const handlers = new Map()

for (const p of products) {
  const apiDir = join(__dirname, 'apps', p.slug, 'api')
  const map = {}
  if (existsSync(apiDir)) {
    for (const f of readdirSync(apiDir)) {
      if (!f.endsWith('.js')) continue
      try {
        const mod = await import(join(apiDir, f))
        if (typeof mod.default === 'function') map[f.slice(0, -3)] = mod.default
      } catch (e) { console.error('import failed', p.slug, f, e.message) }
    }
  }
  handlers.set(p.slug, map)
  for (const d of p.domains) byHost.set(d.toLowerCase(), p)
}

const productFor = (req) => byHost.get((req.headers.host || '').split(':')[0].toLowerCase()) || null

const app = express()
app.use(express.json())

app.get('/__health', (req, res) => res.json({
  products: products.length,
  handlers: Object.fromEntries([...handlers].map(([k, v]) => [k, Object.keys(v)]))
}))

app.all('/api/:name', (req, res) => {
  const p = productFor(req)
  if (!p) return res.status(404).json({ error: 'Unknown host' })
  const handler = (handlers.get(p.slug) || {})[req.params.name]
  if (!handler) return res.status(404).json({ error: 'Not found' })
  const prev = process.env.VITE_PRODUCT_ID
  process.env.VITE_PRODUCT_ID = p.product_id
  let out
  try { out = handler(req, res) }
  catch (e) { process.env.VITE_PRODUCT_ID = prev; return res.status(500).json({ error: String(e) }) }
  process.env.VITE_PRODUCT_ID = prev
  Promise.resolve(out).catch(e => { if (!res.headersSent) res.status(500).json({ error: String(e) }) })
})

app.use((req, res) => {
  const p = productFor(req)
  if (!p) return res.status(404).send('Unknown host')
  const dist = join(__dirname, 'apps', p.slug, 'dist')
  if (!existsSync(dist)) return res.status(404).send('No build for ' + p.slug)
  express.static(dist)(req, res, () => {
    const idx = join(dist, 'index.html')
    existsSync(idx) ? res.sendFile(idx) : res.status(404).send('No index for ' + p.slug)
  })
})

app.listen(process.env.PORT || 3000, () => console.log('unified dashboards on ' + (process.env.PORT || 3000) + ' - ' + products.length + ' products'))
