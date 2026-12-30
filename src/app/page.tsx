import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { getAllPosts, CATEGORIES, SITE_NAME, SITE_URL } from '@/lib/mdx'
import { BlogCard } from '@/components/BlogCard'

import { TopTenSection } from '@/components/TopTenSection'

export const metadata: Metadata = {
  title: `${SITE_NAME} Biedt Eerlijke Fietsreviews & Koopgidsen`,
  description: `De eerlijkste fietsreviews van Nederland. Onafhankelijk getest. Wielrennen, MTB, gravel en e-bike.`,
  alternates: { canonical: SITE_URL },
}

export default function HomePage() {
  const posts = getAllPosts()
  const recent = posts.slice(0, 6)
  return (
    <>
      <section className="bg-gray-50 border-b border-gray-200 py-10 md:py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-red mb-3">Wielrennen - MTB - Gravel - E-bike</p>
            <h1 className="font-display font-black leading-none text-5xl lg:text-6xl mb-4">
              De eerlijkste<br/>fietsreviews<br/>van <em className="not-italic text-brand-red">Nederland</em>
            </h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-6 max-w-md">
              Onafhankelijk getest op eigen ritten. Eerlijk advies voor elk budget, inclusief actuele bol.com prijzen.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/blog/" className="bg-brand-red text-white font-semibold px-6 py-3 rounded no-underline whitespace-nowrap border-2 border-brand-red hover:bg-brand-red-dark hover:text-white text-base">Alle reviews</Link>
              <Link href="/categorie/training/" className="border-2 border-gray-800 text-gray-800 font-semibold px-6 py-3 rounded no-underline whitespace-nowrap hover:bg-gray-100 hover:text-gray-800 text-base">Trainingstips</Link>
            </div>
          </div>
          <figure className="m-0">
            <Image src="/images/auteurs/olav-van-der-wal-breed.webp" alt="Olav van der Wal op de racefiets op een bergweg"
              width={1000} height={750} priority sizes="(max-width: 768px) 100vw, 540px" className="w-full rounded aspect-[3/2] object-cover object-top" />
            <figcaption className="text-sm text-gray-600 mt-2">Olav van der Wal, eigenaar en tester. <Link href="/hoe-wij-testen/" className="underline">Zo testen we</Link></figcaption>
          </figure>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-display font-bold text-2xl mt-0">Rubrieken</h2>
          <div className="flex-1 h-px bg-gray-200"/>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
          {Object.entries(CATEGORIES).map(([slug,{label,color}])=>(
            <Link key={slug} href={`/categorie/${slug}/`} className="border border-gray-200 rounded p-3 text-center no-underline hover:border-brand-red transition-colors">
              <span className="text-sm font-bold uppercase tracking-wide block whitespace-nowrap" style={{color}}>{label}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl mt-0">Laatste artikelen</h2>
          <Link href="/blog/" className="text-sm text-brand-red font-medium no-underline hover:underline">Alle {posts.length} artikelen</Link>
        </div>
        {recent.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{recent.map(post=><BlogCard key={post.slug} post={post}/>)}</div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg mb-2">Eerste artikelen komen binnenkort.</p>
            <p className="text-sm">Voeg MDX-bestanden toe aan <code>/content/blog/</code></p>
          </div>
        )}
      </section>
      <TopTenSection />
    </>
  )
}

