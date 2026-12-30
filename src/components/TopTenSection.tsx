// src/components/TopTenSection.tsx
import Link from 'next/link'

interface TopItem {
  rank: number
  slug: string
  title: string
  category: string
}

const topItems: TopItem[] = [
  {
    rank: 1,
    slug: 'wielrennen-voor-beginners',
    title: 'Wielrennen voor beginners',
    category: 'Wielrennen'
  },
  {
    rank: 2,
    slug: 'beste-racefiets-onder-1000',
    title: 'Beste racefiets onder 1000 euro',
    category: 'Wielrennen'
  },
  {
    rank: 3,
    slug: 'beste-racefiets-onder-2000',
    title: 'Beste racefiets onder 2000 euro',
    category: 'Wielrennen'
  },
  {
    rank: 4,
    slug: 'beste-gravel-fiets',
    title: 'Gravel fiets kopen gids',
    category: 'Gravel'
  },
  {
    rank: 5,
    slug: 'beste-fietsschoenen-heren',
    title: 'Beste wielrenschoenen heren',
    category: 'Kleding'
  },
  {
    rank: 6,
    slug: 'beste-fietshelm-onder-100',
    title: 'Beste fietshelm onder 100 euro',
    category: 'Wielrennen'
  },
  {
    rank: 7,
    slug: 'beste-mtb-onder-500',
    title: 'Beste mountainbike onder 500 euro',
    category: 'MTB'
  },
  {
    rank: 8,
    slug: 'wielrennen-in-de-regen',
    title: 'Wielrennen in de regen: 12 tips',
    category: 'Wielrennen'
  },
  {
    rank: 9,
    slug: 'beste-e-bike-dames',
    title: 'Beste e-bike voor dames',
    category: 'E-bike'
  },
  {
    rank: 10,
    slug: 'garmin-vs-wahoo',
    title: 'Garmin vs Wahoo fietscomputer',
    category: 'Wielrennen'
  }
]

export function TopTenSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-1">
            Meest gelezen
          </h2>
          <p className="text-gray-600">
            De populairste artikelen op Fietsvoeter.nl
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
          {topItems.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="flex items-center gap-4 py-4 border-b border-gray-200 group hover:no-underline"
            >
              <span className="font-display text-3xl font-black text-[#E2001A] w-9 tabular-nums">
                {item.rank}
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mt-0 mb-0.5 leading-snug group-hover:text-brand-red">
                  {item.title}
                </h3>
                <span className="text-sm text-gray-600">
                  {item.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
