'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'

const KEY = 'cookie-keuze'
const EVENT = 'cookie-instellingen'

export function CookieInstellingen() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENT))}
      className="text-sm text-gray-500 hover:text-white transition-colors">
      Cookie-instellingen
    </button>
  )
}

export default function CookieConsent({ gaId }: { gaId: string }) {
  const [keuze, setKeuze] = useState<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let opgeslagen: string | null = null
    try { opgeslagen = localStorage.getItem(KEY) } catch {}
    setKeuze(opgeslagen)
    setOpen(!opgeslagen)
    const toon = () => setOpen(true)
    window.addEventListener(EVENT, toon)
    return () => window.removeEventListener(EVENT, toon)
  }, [])

  function kies(waarde: 'ja' | 'nee') {
    try { localStorage.setItem(KEY, waarde) } catch {}
    setOpen(false)
    if (keuze === 'ja' && waarde === 'nee') {
      // toestemming ingetrokken: Analytics-cookies wissen en opnieuw laden
      const domein = location.hostname.replace(/^www\./, '')
      document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => n.startsWith('_ga')).forEach(n => {
        document.cookie = `${n}=; Max-Age=0; path=/`
        document.cookie = `${n}=; Max-Age=0; path=/; domain=.${domein}`
      })
      location.reload()
      return
    }
    setKeuze(waarde)
  }

  const knop = 'flex-1 rounded-lg border border-gray-900 px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100'
  return (
    <>
      {keuze === 'ja' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="lazyOnload" />
          <Script id="ga4-init" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {open && (
        <div role="dialog" aria-label="Cookiekeuze"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
          <p className="mb-3 text-sm text-gray-700">
            Mogen we met Google Analytics meten hoe de site wordt gebruikt?{' '}
            <Link href="/privacybeleid/" className="text-red-600 underline">Privacybeleid</Link>
          </p>
          <div className="flex gap-3">
            <button type="button" className={knop} onClick={() => kies('nee')}>Weigeren</button>
            <button type="button" className={knop} onClick={() => kies('ja')}>Accepteren</button>
          </div>
        </div>
      )}
    </>
  )
}
