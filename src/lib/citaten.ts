// Deze zinnen stonden letterlijk in veel artikelen. Elke zin blijft op één pagina staan;
// op de andere pagina's wordt het citaatblok bij het bouwen weggelaten. De artikelen zelf blijven ongewijzigd.
const EEN_PLEK: Record<string, string> = {
  "Mijn advies op basis van eigen ervaring: investeer in kwaliteit hier, je merkt het direct op de fiets.":
    'beste-fietstrainer',
  "Na jaren testen op echte ritten is dit mijn eerlijke conclusie: kwaliteit zit in de details die je pas merkt na honderd kilometer.":
    'beste-mtb-schoenen',
  "In mijn ervaring maakt de juiste keuze hier een meetbaar verschil op de fiets. Dit is waar ik op let.":
    'fiets-montagestandaard',
  "Na uitgebreid testen kan ik zeggen: dit is wat echt werkt in de Nederlandse praktijk.":
    'beste-fietskleding',
  "Ik heb dit product twee seizoenen gebruikt en kan zeggen dat het zijn prijs waard is voor de serieuze fietser.":
    'continental-gp5000-review',
  "Ik gebruik dit zelf al twee seizoenen en dit is mijn eerlijke oordeel na echte kilometers.":
    'beste-fietsbroek-lange-afstand',
}

export function zonderHerhaaldeCitaten(content: string, slug: string): string {
  return content.replace(/<ExpertQuote\b[\s\S]*?\/>/g, blok => {
    const plek = EEN_PLEK[blok.match(/quote="([^"]*)"/)?.[1] ?? '']
    return plek && plek !== slug ? '' : blok
  })
}

// Bij ruim 260 artikelen stond de kopafbeelding nog een keer in de tekst. De tweede keer laten we hem weg.
export function zonderDubbeleKopfoto(content: string, kopfoto: string): string {
  if (!kopfoto) return content
  return content.replace(/<PostImage\b[\s\S]*?\/>/g, blok => blok.includes(`"${kopfoto}"`) ? '' : blok)
}
