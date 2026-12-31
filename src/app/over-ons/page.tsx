import { paginaOpenGraph } from '@/lib/seo'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  ...paginaOpenGraph('Over Ons', 'Wie zit er achter Fietsvoeter.nl? Maak kennis met Olav, eigenaar en tester. Lees hoe hij fietsen en uitrusting beoordeelt en hoe de site geld verdient.', '/over-ons/'),
  alternates: { canonical: 'https://www.fietsvoeter.nl/over-ons/' },
  title: 'Over Ons',
  description: 'Wie zit er achter Fietsvoeter.nl? Maak kennis met Olav, eigenaar en tester. Lees hoe hij fietsen en uitrusting beoordeelt en hoe de site geld verdient.',
}

export default function OverOnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Over Fietsvoeter.nl</h1>

      <p className="text-gray-700 text-lg mb-6">
        Fietsvoeter.nl is begonnen met een simpele frustratie: de meeste fietsreviews online zijn
        óf geschreven door mensen die het product nooit hebben gebruikt, óf zo voorzichtig dat je
        er niets aan hebt. Wij doen dat anders.
      </p>

      <p className="text-gray-700 mb-8">
        Achter Fietsvoeter.nl zit Olav, die de reviews schrijft vanuit zijn eigen rijervaring. Geen gesponsorde content, geen mooie praatjes voor merken
        die advertentiebudget hebben. Wel eerlijke meningen, vergelijkingen op basis van
        technische data en praktijkervaring, en duidelijke aanbevelingen die je daadwerkelijk
        iets opleveren.
      </p>

      <h2 className="text-2xl font-bold text-gray-900 mb-6">Wie test er?</h2>

      <div className="max-w-xl mb-10">
        <div className="bg-gray-50 rounded-3xl overflow-hidden ">
          <div className="aspect-[4/3] relative overflow-hidden">
            <Image
              src="/images/auteurs/olav-breed-licht.webp"
              alt="Olav op de racefiets op een bergweg"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="p-5">
            <h3 className="text-xl font-bold text-gray-900 mt-0 mb-1">Olav</h3>
            <p className="text-red-600 text-sm font-medium mb-3">Eigenaar van Fietsvoeter</p>
            <p className="text-gray-600 text-sm mb-4">
              Olav is eigenaar van Fietsvoeter. De spullen die hij test koopt hij veelal zelf of leent hij van kennissen uit zijn wielergroep.
            </p>
            <p className="text-sm mb-4">
              <a href="https://www.strava.com/athletes/120294424" target="_blank" rel="noopener noreferrer me" className="text-red-600 hover:underline">Bekijk Olav op Strava</a>
            </p>
            <Link
              href="/auteur/olav/"
              className="inline-block bg-red-600 text-white text-sm font-medium px-5 py-2.5 rounded-full whitespace-nowrap hover:bg-red-700 hover:text-white transition-colors"
            >
              Bekijk profiel & artikelen
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Hoe wij werken</h2>
        <p className="text-gray-700 mb-4">
          We beoordelen producten op basis van eigen rijervaring, technische specificaties,
          gebruikersdata uit de community en vergelijkingsdata van gespecialiseerde testbronnen.
          Als we iets zelf niet hebben gereden, zeggen we dat — en dan maken we duidelijk op
          welke basis we de beoordeling geven.
        </p>
        <p className="text-gray-700 mb-4">
          Zo verdienen we geld: koop je iets via een link naar bol.com, dan krijgen wij een kleine commissie. Jij betaalt niets extra.
        </p>
        <Link href="/hoe-wij-testen/" className="text-red-600 font-medium hover:underline">
          Lees onze volledige testmethodologie
        </Link>
      </div>
    </div>
  )
}
