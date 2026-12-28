import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { Category, ContentType, CATEGORIES } from './categories'
import { kopZonderJaartal, tekstZonderJaartal, jaarMag } from './jaartal'
import { zonderHerhaaldeCitaten } from './citaten'

const kop = (t: string, lastmod: string) => jaarMag(t, lastmod) ? t : kopZonderJaartal(t)
const tekst = (t: string, lastmod: string) => jaarMag(t, lastmod) ? t : tekstZonderJaartal(t)

export type { Category, ContentType }
export { CATEGORIES, PARTNER_ID, SITE_URL, SITE_NAME, YEAR, bolLink } from './categories'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

// Alleen voor de sitemap: op 25-12-2026 werden tabellen, FAQ en Lees-ook in alle artikelen zichtbaar.
// De datum die bezoekers zien (lastmod) is de laatste inhoudelijke wijziging uit het artikel zelf.
const CONTENT_SINDS = '2026-12-25'
const laatstGewijzigd = (d: string) => (d && new Date(d) > new Date(CONTENT_SINDS) ? d : CONTENT_SINDS)

export interface AffiliateProduct {
  product:   string
  bolSearch: string
  label:     string
}

export interface PostMeta {
  title:           string
  author:          string
  slug:            string
  date:            string
  lastmod:         string
  sitemapDatum:    string
  category:        Category
  contentType:     ContentType
  keywords:        string[]
  metaTitle:       string
  metaDescription: string
  featuredImage:   string
  imageAlt:        string
  excerpt:         string
  affiliate:       AffiliateProduct[]
  schema:          string
  rating?:         number
  readingTime:     string
  published:       boolean
}

export interface Post extends PostMeta {
  content: string
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  return fs
    .readdirSync(BLOG_DIR)
    .filter(f => f.endsWith('.mdx'))
    .map(filename => {
      const slug = filename.replace('.mdx', '')
      const raw  = fs.readFileSync(path.join(BLOG_DIR, filename), 'utf8')
      const { data } = matter(raw)
      const rt = readingTime(raw)
      return {
        title:           kop(data.title || '', data.lastmod || data.date),
        author:          data.author          || '',
        slug,
        date:            data.date            || '',
        lastmod:         data.lastmod || data.date || '',
        sitemapDatum:    laatstGewijzigd(data.lastmod || data.date),
        category:        data.category        || 'wielrennen',
        contentType:     data.contentType     || 'guide',
        keywords:        (data.keywords || []).map((k: string) => kopZonderJaartal(String(k))),
        metaTitle:       kop(data.metaTitle || data.title || '', data.lastmod || data.date),
        metaDescription: kop(data.metaDescription || '', data.lastmod || data.date),
        featuredImage:   data.featuredImage   || '',
        imageAlt:        kop(data.imageAlt || '', data.lastmod || data.date),
        excerpt:         kop(data.excerpt || '', data.lastmod || data.date),
        affiliate:       data.affiliate       || [],
        schema:          data.schema          || 'article',
        rating:          data.rating,
        readingTime:     `${Math.ceil(rt.minutes)} min lezen`,
        published:       data.published !== false,
      } as PostMeta
    })
    .filter(p => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | null {
  const filepath = path.join(BLOG_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filepath)) return null
  const raw = fs.readFileSync(filepath, 'utf8')
  const { data, content } = matter(raw)
  const rt = readingTime(raw)
  return {
    title:           kop(data.title || '', data.lastmod || data.date),
    author:          data.author          || '',
    slug,
    date:            data.date            || '',
    lastmod:         data.lastmod || data.date || '',
        sitemapDatum:    laatstGewijzigd(data.lastmod || data.date),
    category:        data.category        || 'wielrennen',
    contentType:     data.contentType     || 'guide',
    keywords:        (data.keywords || []).map((k: string) => kopZonderJaartal(String(k))),
    metaTitle:       kop(data.metaTitle || data.title || '', data.lastmod || data.date),
    metaDescription: kop(data.metaDescription || '', data.lastmod || data.date),
    featuredImage:   data.featuredImage   || '',
    imageAlt:        kop(data.imageAlt || '', data.lastmod || data.date),
    excerpt:         kop(data.excerpt || '', data.lastmod || data.date),
    affiliate:       data.affiliate       || [],
    schema:          data.schema          || 'article',
    rating:          data.rating,
    readingTime:     `${Math.ceil(rt.minutes)} min lezen`,
    published:       data.published !== false,
    content: zonderHerhaaldeCitaten(tekst(content, data.lastmod || data.date), slug),
  } as Post
}

export function getPostsByCategory(category: Category): PostMeta[] {
  return getAllPosts().filter(p => p.category === category)
}

export function getRelatedPosts(slug: string, category: Category, limit = 3): PostMeta[] {
  // De volgende artikelen in de rubriek (rondlopend), zodat elk artikel evenveel links krijgt.
  const posts = getPostsByCategory(category)
  const start = posts.findIndex(p => p.slug === slug) + 1
  return [...posts.slice(start), ...posts.slice(0, start)]
    .filter(p => p.slug !== slug)
    .slice(0, limit)
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  return fs
    .readdirSync(BLOG_DIR)
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace('.mdx', ''))
}
