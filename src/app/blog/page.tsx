import { paginaOpenGraph } from '@/lib/seo'
import { getAllPosts, CATEGORIES } from '@/lib/mdx'
import BlogClient from './BlogClient'

export const metadata = {
  ...paginaOpenGraph('Alle Fietsreviews & Koopgidsen', 'Onafhankelijke fietsreviews en koopgidsen voor wielrennen, MTB, gravel en e-bike. Eerlijk vergeleken op specificaties en ervaring.', '/blog/'),
  alternates: { canonical: 'https://www.fietsvoeter.nl/blog/' },
  title: 'Alle Fietsreviews & Koopgidsen',
  description: 'Onafhankelijke fietsreviews en koopgidsen voor wielrennen, MTB, gravel en e-bike. Eerlijk vergeleken op specificaties en ervaring.',
}

export default async function BlogOverzichtPagina() {
  const posts = await getAllPosts()
  return (
    <>
      <BlogClient posts={posts} />
      {/* Volledige lijst in de HTML: het overzicht hierboven toont er maar 50 tegelijk. */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <details className="border-t border-gray-200 pt-6">
          <summary className="font-display font-bold text-xl cursor-pointer">Alle artikelen per rubriek</summary>
          {Object.entries(CATEGORIES).map(([slug, { label }]) => (
            <div key={slug} className="mt-5">
              <h2 className="font-bold text-base mb-2">{label}</h2>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-1">
                {posts.filter(p => p.category === slug).map(p => (
                  <li key={p.slug}>
                    <a href={`/blog/${p.slug}/`} className="text-sm text-gray-600 hover:underline">{p.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </section>
    </>
  )
}
