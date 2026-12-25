// Stopt de build bij een onbekende categorie of een tweede hoofdkop in een artikel.
const fs = require('fs')
const path = require('path')
const OK = ['wielrennen', 'mtb', 'gravel', 'e-bike', 'training', 'kleding', 'voeding']
const dir = path.join(process.cwd(), 'content', 'blog')
const errors = []
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mdx'))) {
  const s = fs.readFileSync(path.join(dir, f), 'utf8')
  const cat = (s.match(/^category:\s*["']?([^"'\r\n]+)/m) || [])[1]
  if (!OK.includes(cat)) errors.push(`${f}: onbekende categorie "${cat}" (kies uit ${OK.join(', ')})`)
  if (/^# /m.test(s)) errors.push(`${f}: regel met "# " geeft een tweede hoofdkop, gebruik "## "`)
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1) }
console.log('Inhoudscontrole in orde')
