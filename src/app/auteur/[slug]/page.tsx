import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts } from '@/lib/mdx'
import { paginaOpenGraph, schemaAuteurspagina } from '@/lib/seo'

const AUTEURS: Record<string, {
  naam: string
  voornaam: string
  titel: string
  ervaring: string
  specialisatie: string
  bio: string[]
  fietsen: string[]
  foto: string
  fotoAlt: string
}> = {
  'olav': {
    naam: 'Olav',
    voornaam: 'Olav',
    titel: 'Eigenaar van Fietsvoeter',
    ervaring: 'Eigenaar en tester',
    specialisatie: 'Fietsen en fietsuitrusting',
    bio: [
      'Olav is eigenaar van Fietsvoeter. De spullen die hij test koopt hij veelal zelf of leent hij van kennissen uit zijn wielergroep.',
    ],
    fietsen: [],
    foto: '/images/auteurs/olav-licht.webp',
    fotoAlt: 'Olav op de racefiets op een bergweg',
  },
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params
  const auteur = AUTEURS[slug]
  if (!auteur) return {}
  return {
    title: `${auteur.naam} — ${auteur.titel}`,
    description: `${auteur.naam} is eigenaar van Fietsvoeter.nl en schrijft over racefietsen, gravel, MTB en e-bikes. Bekijk zijn reviews en koopgidsen.`,
    ...paginaOpenGraph(`${auteur.naam} — ${auteur.titel}`, `${auteur.naam} is eigenaar van Fietsvoeter.nl en schrijft over racefietsen, gravel, MTB en e-bikes. Bekijk zijn reviews en koopgidsen.`, `/auteur/${slug}/`),
    alternates: { canonical: `https://www.fietsvoeter.nl/auteur/${slug}/` },
  }
}

export function generateStaticParams() {
  return Object.keys(AUTEURS).map(slug => ({ slug }))
}

export default async function AuteurPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const auteur = AUTEURS[slug]
  if (!auteur) notFound()

  const allePosts = await getAllPosts()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaAuteurspagina(slug, auteur.naam, auteur.foto)) }} />

      {/* Hero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div className="md:col-span-1">
          <div className="aspect-[3/4] relative rounded-3xl overflow-hidden">
            <Image
              src={auteur.foto}
              alt={auteur.fotoAlt}
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
        <div className="md:col-span-2 flex flex-col justify-center">
          <div className="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 w-fit">
            {auteur.titel}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{auteur.naam}</h1>
          <p className="text-gray-500 text-sm mb-4">{auteur.ervaring} · {auteur.specialisatie}</p>
          {auteur.bio.map((alinea, i) => (
            <p key={i} className="text-gray-700 mb-3 leading-relaxed">{alinea}</p>
          ))}
          <p className="mb-1">
            <a href="https://www.strava.com/athletes/120294424" target="_blank" rel="noopener noreferrer me" className="text-red-600 font-medium hover:underline">Bekijk Olav op Strava</a>
          </p>
          <div className="mt-4 space-y-1">
            {auteur.fietsen.map((fiets, i) => (
              <p key={i} className="text-sm text-gray-500">{fiets}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Methodologie link */}
      <div className="bg-gray-50  rounded-3xl p-5 mb-10">
        <p className="text-gray-700 text-sm">
          <strong className="text-gray-900">
            Hoe beoordeelt {auteur.voornaam} producten?
          </strong>{' '}
          We werken met een vaste testmethode gebaseerd op eigen rijervaring, technische data en externe bronnen.{' '}
          <Link href="/hoe-wij-testen/" className="text-red-600 hover:underline font-medium">
            Lees onze volledige methodologie →
          </Link>
        </p>
      </div>

      {/* Recente blogs */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Alle reviews &amp; gidsen</h2>
        <p className="text-gray-500 text-sm mb-6">
          Bekijk{' '}
          <Link href="/blog/" className="text-red-600 hover:underline">alle artikelen van Fietsvoeter.nl</Link>.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(allePosts as any[]).slice(0, 8).map((post: any) => {
            const slug2 = post.slug || post.frontmatter?.slug
            const title = post.title || post.frontmatter?.title
            const cat = post.category || post.frontmatter?.category
            return (
              <Link
                key={slug2}
                href={`/blog/${slug2}/`}
                className="block druk p-5 bg-gray-50 rounded-3xl hover:bg-gray-100 hover:no-underline"
              >
                <span className="text-xs text-red-600 font-medium uppercase tracking-wide">{cat}</span>
                <h3 className="text-sm font-semibold text-gray-900 mt-1 line-clamp-2">{title}</h3>
              </Link>
            )
          })}
        </div>
        <div className="mt-6">
          <Link href="/blog/" className="text-red-600 font-medium hover:underline">
            Bekijk alle artikelen →
          </Link>
        </div>
      </div>

    </div>
  )
}
