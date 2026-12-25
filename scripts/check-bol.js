// Stopt de build als een bol.com-knop kapot is. De vorige versie van de site blijft dan online.
const fs = require('fs')
const path = require('path')

const fouten = []
const map = path.join(__dirname, '..', 'content', 'blog')
for (const naam of fs.readdirSync(map).filter(f => f.endsWith('.mdx'))) {
  const tekst = fs.readFileSync(path.join(map, naam), 'utf8')
  const knoppen = tekst.match(/<BolBtn\b[^<]*?\/>/g) || []
  if (knoppen.length !== (tekst.match(/<BolBtn\b/g) || []).length) fouten.push(`${naam}: knop niet goed afgesloten`)
  for (const knop of knoppen) {
    if (!/\ssearch="[^"]*[^"\s][^"]*"/.test(knop) || !/\slabel="[^"]*[^"\s][^"]*"/.test(knop)) {
      fouten.push(`${naam}: knop zonder search of label: ${knop.slice(0, 100)}`)
    }
  }
  const kop = tekst.split('---')[1] || ''
  const producten = (kop.match(/^\s*-\s*product:/gm) || []).length
  const zoektermen = (kop.match(/^\s*bolSearch:\s*"?[^"\s]/gm) || []).length
  if (producten !== zoektermen) fouten.push(`${naam}: product zonder bolSearch bovenin het bestand`)
}

const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'components', 'MDXComponents.tsx'), 'utf8')
if (!code.includes("PARTNER_ID = '1361557'") || !code.includes('https://partner.bol.com/click/click')) {
  fouten.push('MDXComponents.tsx: partner-ID of bol.com-linkadres ontbreekt')
}

if (fouten.length) {
  console.error('Bol.com-knoppen niet in orde:\n' + fouten.join('\n'))
  process.exit(1)
}
console.log('Bol.com-knoppen in orde')
