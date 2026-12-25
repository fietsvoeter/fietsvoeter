import type { Metadata } from 'next'
import { SITE_NAME } from '@/lib/mdx'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fietsvoeter.nl/privacybeleid/' }, title: `Privacybeleid — ${SITE_NAME}` }
export default function PrivacybeleidPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1>Privacybeleid</h1>
      <p><em>Laatste update: december 2026</em></p>
      <p>Fietsvoeter.nl is een website van Olsok, KvK-nummer 91592283. Olsok is verantwoordelijk voor de verwerking van persoonsgegevens via deze site.</p>
      <h2>Statistieken (Google Analytics 4)</h2>
      <p>Alleen als je toestemming geeft, plaatsen we cookies van Google Analytics om te meten hoe de site wordt gebruikt, zoals bezochte pagina’s en het type apparaat. Google verwerkt deze gegevens, mogelijk ook buiten de Europese Unie. Je kunt je keuze altijd wijzigen via ‘Cookie-instellingen’ onderaan de pagina. Je keuze zelf bewaren we in je browser.</p>
      <h2>Affiliatelinks</h2>
      <p>Klik je op een link naar bol.com, dan kan bol.com cookies plaatsen om de aankoop aan ons toe te kennen. Daarop is het privacybeleid van bol.com van toepassing.</p>
      <h2>Hosting en contact</h2>
      <p>De site draait bij Vercel, dat technische gegevens zoals je IP-adres verwerkt om pagina’s te tonen en de site te beveiligen. Mail je ons, dan gebruiken we je gegevens om je vraag te beantwoorden.</p>
      <h2>Je rechten</h2>
      <p>Je mag je gegevens inzien, laten verbeteren of verwijderen en bezwaar maken. Mail naar <a href="mailto:info@fietsvoeter.nl">info@fietsvoeter.nl</a>. Je kunt ook een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
    </div>
  )
}