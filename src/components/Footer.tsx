import { CookieInstellingen } from '@/components/CookieConsent'
import Link from 'next/link'
import { CATEGORIES, YEAR, SITE_NAME } from '@/lib/categories'

export function Footer() {
  return (
    <footer className="site-footer bg-gray-50 text-gray-500 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">

          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="merk font-black text-xl text-gray-900 no-underline">
              fiets<span className="text-brand-red">voeter</span>.nl
            </Link>
            <p className="text-sm mt-3 text-gray-500 leading-relaxed">
              Onafhankelijke fietsreviews voor Nederland. Op basis van eigen ritten, specificaties en ervaringen van rijders.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 mt-0 mb-4">Rubrieken</p>
            <ul className="space-y-2">
              {Object.entries(CATEGORIES).map(([slug, { label }]) => (
                <li key={slug}>
                  <Link
                    href={`/categorie/${slug}/`}
                    className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 mt-0 mb-4">Over ons</p>
            <ul className="space-y-2">
              <li><Link href="/over-ons/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Wie zijn wij</Link></li>
              <li><Link href="/contact/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Contact</Link></li>
              <li><Link href="/blog/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Alle artikelen</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-900 mt-0 mb-4">Juridisch</p>
            <ul className="space-y-2">
              <li><Link href="/hoe-wij-testen/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Hoe wij testen</Link></li>
              <li><Link href="/privacybeleid/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Privacybeleid</Link></li>
              <li><Link href="/affiliate-disclosure/" className="text-xs text-gray-600 hover:text-gray-900 no-underline transition-colors">Affiliate disclosure</Link></li>
              <li><CookieInstellingen /></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between gap-3">
          <p className="text-xs text-gray-500">© {YEAR} {SITE_NAME} — Alle rechten voorbehouden · Olsok · KvK 91592283</p>
          <p className="text-xs text-gray-500">Affiliate disclosure: commissie via bol.com partner links</p>
        </div>
        <p className="text-xs text-gray-500 mt-4 leading-relaxed border-t border-gray-200 pt-4">
          {SITE_NAME} neemt deel aan het bol.com partnerprogramma. Bij aankoop via onze links ontvangen wij een kleine commissie — zonder extra kosten voor jou.
        </p>
      </div>
    </footer>
  )
}