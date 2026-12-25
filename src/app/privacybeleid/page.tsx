import type { Metadata } from 'next'
import { SITE_NAME } from '@/lib/mdx'
export const metadata: Metadata = {
  alternates: { canonical: 'https://www.fietsvoeter.nl/privacybeleid/' }, title: `Privacybeleid — ${SITE_NAME}` }
export default function PrivacybeleidPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1>Privacybeleid</h1>
      <p><em>Laatste update: januari 2026</em></p>
      <p>{SITE_NAME} verwerkt persoonsgegevens conform de AVG.</p>
      <h2>Cookies</h2>
      <p>Wij gebruiken Google Analytics 4 (geanonimiseerd) en functionele cookies.</p>
      <p>Vragen: <a href="mailto:info@fietsvoeter.nl">info@fietsvoeter.nl</a></p>
    </div>
  )
}