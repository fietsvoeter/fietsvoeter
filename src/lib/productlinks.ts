// Productnamen die in de lopende tekst een bol.com-partnerlink krijgen (alleen de eerste keer).
// Per artikel: [naam zoals die in de tekst staat, zoekterm op bol.com]
const LINKS: Record<string, [string, string][]> = {
  'beste-fietshandschoenen-winter': [
    ['Castelli Spazio 1', 'Castelli Spazio winterhandschoenen'],
    ['Rapha Pro Team Winter', 'Rapha Pro Team Winter handschoenen'],
    ['Gore Wear Thermo', 'Gore Wear Thermo fietshandschoenen'],
    ['Endura FS260-Pro Winter', 'Endura FS260 Winter fietshandschoenen'],
    ['Decathlon RC900', 'Decathlon RC900 fietshandschoenen'],
  ],
  'beste-mtb-onder-500': [
    ['Trek Marlin 5', 'Trek Marlin 5 mountainbike'],
    ['Giant Talon 4', 'Giant Talon 4 mountainbike'],
    ['Aim', 'Cube Aim mountainbike'],
    ['Decathlon Rockrider ST 540', 'Rockrider ST 540 mountainbike'],
    ['Rockhopper', 'Specialized Rockhopper mountainbike'],
  ],
  'beste-e-bike-onder-2000': [
    ['Batavus Finez E-go Power', 'Batavus Finez E-go e-bike'],
    ['Cortina E-U4 Transport', 'Cortina E-U4 e-bike'],
    ['E-Motion M8b', 'Sparta E-Motion e-bike'],
    ['Giant Escape E+ 1', 'Giant Escape E+ e-bike'],
    ['Gazelle Medeo T9', 'Gazelle Medeo e-bike'],
  ],
  'shimano-deore-vs-xt': [
    ['Deore M6100 rem', 'Shimano Deore M6100 remmen'],
    ['XT M8100', 'Shimano XT M8100 remmen'],
    ['Deore-cassette', 'Shimano Deore M6100 cassette'],
    ['XT-cassette', 'Shimano XT M8100 cassette'],
    ['SLX', 'Shimano SLX M7100 groepset'],
  ],
  'fiets-montagestandaard': [
    ['Feedback Sports Omnium', 'Feedback Sports Omnium montagestandaard'],
    ['Elite standaard', 'Elite fietstrainer standaard'],
    ['Tacx Galaxia', 'Tacx Galaxia T1100'],
    ['Feedback Sports Pro-Elite', 'Feedback Sports Pro-Elite standaard'],
    ['Topeak Flashstand', 'Topeak Flashstand MX'],
  ],
  'shimano-105-vs-ultegra': [
    ['Shimano 105 R7100', 'Shimano 105 R7100 groepset'],
    ['Ultegra R8100', 'Shimano Ultegra R8100 groepset'],
    ['105 Di2', 'Shimano 105 Di2 R7150'],
  ],
}

// Alleen gewone tekstregels: geen koppen, tabellen, knoppen of eigenschappen van blokken.
const isTekst = (regel: string) => /^(<a\s|(?![<#{}\[\]()|\s])(?!\w+=))/.test(regel) && regel.length > 40
const zonderMerklink = (regel: string) => regel.replace(/<a href="[^"]*"[^>]*>([^<]*)<\/a>/g, '$1')

export function linkProducten(slug: string, content: string): string {
  const regels = content.split('\n')
  for (const [naam, zoek] of LINKS[slug] ?? []) {
    const veilig = naam.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // niet binnen een andere link, tag of langere naam
    const patroon = new RegExp(`(?<![\\w\\[/="-])${veilig}(?![\\w\\]])(?![^<>]*>)(?![^<]*</BolTekst>)`)
    const i = regels.findIndex(r => isTekst(r) && patroon.test(zonderMerklink(r)))
    if (i === -1) continue
    const regel = patroon.test(regels[i]) ? regels[i] : zonderMerklink(regels[i])
    regels[i] = regel.replace(patroon, m => `<BolTekst search="${zoek}">${m}</BolTekst>`)
  }
  return regels.join('\n')
}
