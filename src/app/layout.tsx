import type { Metadata } from 'next'
import CookieConsent from '@/components/CookieConsent'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import '../styles/globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { schemaWebSite, schemaOrganization } from '@/lib/seo'
import { SITE_URL, SITE_NAME, YEAR } from '@/lib/mdx'

const GA_ID = 'G-6MTGD8V0JL'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow',
  display: 'swap',
  preload: true,
})

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '900'],
  variable: '--font-barlow-condensed',
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} Eerlijke Fietsreviews & Koopgidsen ${YEAR}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Onafhankelijke fietsreviews getest op echte ritten in Nederland. Wielrennen, MTB, gravel en e-bike - actuele koopgidsen en onderhoudstips voor ${YEAR}.`,
  keywords: ['fietsreviews nederland', 'beste fietshelm', 'beste racefiets', 'wielrennen tips', 'mtb koopgids'],
  authors: [{ name: 'Fietsvoeter.nl Redactie', url: SITE_URL }],
  creator: 'Fietsvoeter.nl',
  publisher: 'Fietsvoeter.nl',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'nl_NL',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{
      url: `${SITE_URL}/images/og-default.png`,
      width: 1200,
      height: 630,
      alt: `${SITE_NAME} - Eerlijke Fietsreviews Nederland`,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [`${SITE_URL}/images/og-default.png`],
  },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon-32.png',
  },
  manifest: '/manifest.json',
  other: { 'theme-color': '#E2001A' },
  verification: { google: "N_D_e6LAzOe2VMtZaVbu_d6B7GpKeiQuByjGOVFSLVo" },
}

// Maakt van een bol.com-knop een partnerlink zodra iemand hem echt aanraakt. subid = de pagina.
const BOL_PARTNERLINK = `(function(){function f(e){var a=e.target&&e.target.closest&&e.target.closest('a[data-bol]');if(!a)return;var h=a.getAttribute('href');if(h.indexOf('https://www.bol.com/')!==0)return;var s=location.pathname.replace(/\\/$/,'').split('/').pop()||'home';a.setAttribute('href','https://partner.bol.com/click/click?p=2&t=url&s='+a.getAttribute('data-partner')+'&f=TXL&url='+encodeURIComponent(h)+'&name='+encodeURIComponent(a.getAttribute('data-bol'))+'&subid='+encodeURIComponent(s.slice(0,50)))}['pointerdown','mousedown','touchstart','keydown','click','auxclick','contextmenu'].forEach(function(t){document.addEventListener(t,f,true)})})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://partner.bol.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* GEO meta tags - Nederland */}
        <meta name="geo.region" content="NL" />
        <meta name="geo.placename" content="Nederland" />
        <meta name="geo.country" content="NL" />
        <meta name="language" content="nl" />
        <meta name="content-language" content="nl-NL" />
        <meta name="DC.language" content="nl" />


        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWebSite()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrganization()) }}
        />
      </head>
      <body className="bg-white text-gray-800 antialiased">
        <CookieConsent gaId={GA_ID} />
        <Header />
        <main>{children}</main>
        <Footer />
        <script dangerouslySetInnerHTML={{ __html: BOL_PARTNERLINK }} />
      </body>
    </html>
  )
}
