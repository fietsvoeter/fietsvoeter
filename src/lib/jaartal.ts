// Titels en teksten blijven jaarloos: een jaartal veroudert vanzelf en is geen bewijs van actualiteit.
// Data ("januari 2027", "vanaf 2027") en modeljaren tot en met 2026 in de lopende tekst blijven staan.
const NIET_NA = '(?<!\\b(?:januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december|sinds|vanaf|tot|begin|eind))'

const maak = (jaar: string) => {
  const haakjes = new RegExp(`[ \\t]*\\(${jaar}\\)`, 'g')
  const los = new RegExp(`${NIET_NA}[ \\t]+(?:(?:van|in|voor|anno)[ \\t]+)?${jaar}\\b(?![-/.]\\d)`, 'gi')
  return (tekst: string) => tekst.replace(haakjes, '').replace(los, '')
}

// Koppen en meta-gegevens: elk jaartal weg.
export const kopZonderJaartal = maak('20[2-3]\\d')
// Lopende tekst: alleen de jaarstempel vanaf 2027.
export const tekstZonderJaartal = maak('20(?:2[7-9]|3\\d)')

// Uitzondering: is een artikel kort geleden inhoudelijk bijgewerkt (lastmod vanaf oktober telt
// voor het volgende jaar), dan mag dát jaartal blijven staan. Het vervalt vanzelf als het verouderd is.
export function jaarMag(tekst: string, lastmod: string): boolean {
  const d = new Date(lastmod)
  if (isNaN(d.getTime())) return false
  const jaar = d.getMonth() >= 9 ? d.getFullYear() + 1 : d.getFullYear()
  return jaar >= new Date().getFullYear() && tekst.includes(String(jaar))
}
