import { getAllPosts } from '@/lib/mdx'
import BlogClient from './BlogClient'

export const metadata = {
  alternates: { canonical: 'https://www.fietsvoeter.nl/blog/' },
  title: 'Alle Fietsreviews & Koopgidsen 2027 | Fietsvoeter.nl',
  description: 'Onafhankelijke fietsreviews en koopgidsen voor wielrennen, MTB, gravel en e-bike. Getest op eigen ritten.',
}

export default async function BlogOverzichtPagina() {
  const posts = await getAllPosts()
  return <BlogClient posts={posts} />
}
