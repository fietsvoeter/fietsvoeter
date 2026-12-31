import { notFound } from 'next/navigation'
import Image from 'next/image'
import type { Metadata } from 'next'
import { compileMDX } from 'next-mdx-remote/rsc'
import { getPostBySlug, getAllSlugs, getRelatedPosts, CATEGORIES, SITE_URL } from '@/lib/mdx'
import { schemaArticle, schemaBreadcrumb, buildOpenGraph } from '@/lib/seo'
import { linkProducten } from '@/lib/productlinks'
import { BolBtn, BolTekst, Disclaimer, UpdateBadge, GeoBlock, ExpertQuote, FAQ, CompareTable, RelatedLinks, PostImage, Score, BandendruKCalculator } from '@/components/MDXComponents'
import { TableOfContents } from '@/components/TableOfContents'
import { kopId, kopTekst, koppenUit } from '@/lib/koppen'
import { zonderDubbeleKopfoto } from '@/lib/citaten'
import { BlogCard } from '@/components/BlogCard'

const components = {
  img: (props: any) => (
    <Image
      {...props}
      width={1200}
      height={630}
      loading="lazy"
      alt={props.alt || ''}
    />
  ),
  // Vaste ankers in de HTML, zodat links naar een alinea ook zonder JavaScript werken.
  h2: ({ children, ...p }: any) => <h2 id={kopId(kopTekst(children))} {...p}>{children}</h2>,
  h3: ({ children, ...p }: any) => <h3 id={kopId(kopTekst(children))} {...p}>{children}</h3>,
  BolBtn, BolTekst, Disclaimer, UpdateBadge, GeoBlock, ExpertQuote, FAQ, CompareTable, RelatedLinks, PostImage, Score, BandendruKCalculator, TableOfContents }

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  // Google kapt titels rond 60 tekens af: laat de sitenaam weg als hij er niet bij past
  const titel = post.metaTitle || post.title
  return {
    title: titel.length > 43 ? { absolute: titel } : titel,
    description: post.metaDescription,
    keywords: post.keywords || [],
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}/` },
    openGraph: buildOpenGraph(post),
    // zonder deze regel toont X bij elk artikel de standaardafbeelding
    twitter: { card: 'summary_large_image', images: [post.featuredImage || '/images/og-default.png'] },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  let mdxContent: React.ReactNode = null
  try {
    const bron = zonderDubbeleKopfoto(linkProducten(slug, post.content || ''), post.featuredImage)
    const koppen = koppenUit(bron)
    const { content } = await compileMDX({
      source: bron,
      components: { ...components, TableOfContents: () => <TableOfContents start={koppen} /> },
      // blockJS uit: anders verdwijnen tabellen, FAQ en Lees-ook-blokken. De inhoud komt alleen uit deze repo.
      options: { parseFrontmatter: false, blockJS: false },
    })
    mdxContent = content
  } catch (e) {
    console.error('MDX error voor', slug, e)
    mdxContent = <p>Artikel tijdelijk niet beschikbaar.</p>
  }

  const cat = CATEGORIES[post.category] || { label: post.category, color: '#E2001A', description: '' }
  const related = getRelatedPosts(post.slug, post.category, 3)
  const schema = schemaArticle(post)
  const bc = schemaBreadcrumb([
    { name: 'Home', url: '/' },
    { name: cat.label, url: `/categorie/${post.category}/` },
    { name: post.title, url: `/blog/${post.slug}/` },
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bc) }} />

      <div className="max-w-6xl mx-auto px-4 py-6 lg:py-8">

        {/* Breadcrumb */}
        <nav className="text-xs text-gray-500 py-2 mb-4" aria-label="Breadcrumb">
          <a href="/" className="text-gray-700 underline hover:text-brand-red">Home</a>
          <span className="mx-1">›</span>
          <a href={`/categorie/${post.category}/`} className="text-gray-700 underline hover:text-brand-red">{cat.label}</a>
          <span className="mx-1">›</span>
          <span className="text-gray-500">{post.title}</span>
        </nav>

        {/* Hoofd grid: artikel + sidebar */}
        <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-10">

          {/* Artikel */}
          <article>
            <header className="mb-5">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-sm font-semibold text-brand-red">
                  {cat.label}
                </span>
                {post.rating && <Score value={post.rating} />}
                <span className="text-xs text-gray-500">{post.readingTime}</span>
              </div>
              <h1 className="font-bold mb-3">{post.title}</h1>
              <p className="text-xs text-gray-500">
                Gepubliceerd:{' '}
                {new Date(post.date).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
                {post.lastmod && post.lastmod !== post.date && (
                  <span className="ml-2">
                    · Bijgewerkt:{' '}
                    {new Date(post.lastmod).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                )}
              </p>
            </header>

            {post.featuredImage && (
              <img
                src={post.featuredImage}
                alt={post.imageAlt || post.title}
                width={1200}
                height={630}
                className="w-full h-auto rounded-3xl mb-8"
                loading="eager"
                decoding="async"
                style={{ aspectRatio: '1200/630' }}
              />
            )}

            <div className="prose-fietsvoeter prose prose-lg max-w-none">
              {mdxContent}
            </div>

            {post.affiliate && post.affiliate.length > 0 && (
              <div className="mt-10 p-6 bg-gray-50 rounded-3xl">
                <p className="text-base font-bold mb-3 mt-0">Besproken producten op bol.com</p>
                <div className="flex flex-col gap-1">
                  {post.affiliate.map(({ product, bolSearch, label }) => (
                    <BolBtn key={product} search={bolSearch} label={label || product} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar → op mobiel ONDER het artikel */}
          <aside className="mt-10 lg:mt-0 space-y-5">
            {related.length > 0 && (
              <div className="bg-gray-50 rounded-3xl p-6">
                <p className="font-display font-bold text-base text-gray-900 leading-snug mt-0 mb-3">Meer {cat.label}</p>
                <ul className="space-y-2">
                  {related.map(r => (
                    <li key={r.slug}>
                      <a
                        href={`/blog/${r.slug}/`}
                        className="text-sm text-gray-600 no-underline hover:text-brand-red transition-colors block py-1"
                      >
                        {r.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-gray-50 rounded-3xl p-6">
              <p className="font-display font-bold text-base text-gray-900 leading-snug mt-0 mb-3">Alle rubrieken</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(CATEGORIES).map(([slug, { label }]) => (
                  <a key={slug} href={`/categorie/${slug}/`} className="cat-pill">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16 -mx-4 px-4 md:mx-0 md:px-8 py-10 bg-gray-50 md:rounded-[28px]">
            <h2 className="font-display font-bold text-2xl mb-5">Meer {cat.label} artikelen</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {related.map(p => <BlogCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
