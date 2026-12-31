import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { getAllPosts, CATEGORIES, SITE_NAME, SITE_URL } from '@/lib/mdx'
import { BlogCard } from '@/components/BlogCard'

import { TopTenSection } from '@/components/TopTenSection'

export const metadata: Metadata = {
  title: `${SITE_NAME} Biedt Eerlijke Fietsreviews & Koopgidsen`,
  description: `De eerlijkste fietsreviews van Nederland. Onafhankelijk advies over wielrennen, MTB, gravel en e-bike.`,
  alternates: { canonical: SITE_URL },
}

export default function HomePage() {
  const posts = getAllPosts()
  const recent = posts.slice(0, 6)
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 pt-14 md:pt-20 text-center">
        <p className="text-sm md:text-base font-medium text-gray-500 mb-3">Wielrennen, MTB, gravel en e-bike</p>
        <h1 className="font-bold leading-[1.05] tracking-[-0.03em] text-5xl md:text-7xl mx-auto mb-5">
          De eerlijkste{' '}<br/>fietsreviews{' '}<br className="md:hidden"/>van <em className="not-italic text-brand-red">Nederland</em>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl leading-relaxed mb-8 max-w-xl mx-auto">
          Op basis van eigen ritten, specificaties en ervaringen van rijders. Eerlijk advies voor elk budget, met bronnen die je zelf kunt nakijken.
        </p>
        <div className="flex gap-3 justify-center flex-wrap mb-12 md:mb-16">
          <Link href="/blog/" className="druk bg-brand-red text-white font-medium px-7 py-3 rounded-full no-underline whitespace-nowrap hover:bg-brand-red-dark hover:text-white hover:no-underline">Alle reviews</Link>
          <Link href="/categorie/training/" className="druk bg-gray-200 text-gray-800 font-medium px-7 py-3 rounded-full no-underline whitespace-nowrap hover:bg-gray-100 hover:text-gray-800 hover:no-underline">Trainingstips</Link>
        </div>
        <figure className="m-0">
          <Image src="/images/auteurs/olav-breed-licht.webp" alt="Olav op de racefiets op een bergweg"
            width={1000} height={750} priority sizes="(max-width: 1152px) 100vw, 1120px" className="w-full rounded-[28px] aspect-[4/3] md:aspect-[2/1] object-cover object-[50%_12%]" />
          <figcaption className="text-sm text-gray-500 mt-4">Olav, eigenaar en tester. <Link href="/hoe-wij-testen/" className="text-brand-red underline">Zo testen we</Link></figcaption>
        </figure>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="font-bold text-3xl md:text-4xl mt-0 mb-6">Rubrieken</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
          {Object.entries(CATEGORIES).map(([slug,{label}])=>(
            <Link key={slug} href={`/categorie/${slug}/`} className="druk bg-gray-50 rounded-2xl px-3 py-5 text-center text-gray-800 font-medium no-underline whitespace-nowrap hover:bg-gray-200 hover:text-gray-800 hover:no-underline">{label}</Link>
          ))}
        </div>
      </section>
      <section className="bg-gray-50"><div className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-3xl md:text-4xl mt-0">Laatste artikelen</h2>
          <Link href="/blog/" className="text-sm text-brand-red font-medium whitespace-nowrap no-underline hover:underline">Alle {posts.length} artikelen</Link>
        </div>
        {recent.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{recent.map(post=><BlogCard key={post.slug} post={post}/>)}</div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg mb-2">Eerste artikelen komen binnenkort.</p>
            <p className="text-sm">Voeg MDX-bestanden toe aan <code>/content/blog/</code></p>
          </div>
        )}
      </div></section>
      <TopTenSection />
    </>
  )
}

