import { Post, SITE_URL, SITE_NAME } from './mdx'

export function schemaWebSite() {
  return {
    '@context': 'https://schema.org', '@type': 'WebSite',
    name: SITE_NAME, url: SITE_URL,
    potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/?s={search_term_string}`, 'query-input': 'required name=search_term_string' },
  }
}

export function schemaOrganization() {
  return {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: SITE_NAME, url: SITE_URL,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/og-default.png` },
    contactPoint: { '@type': 'ContactPoint', email: 'info@fietsvoeter.nl', contactType: 'customer service', availableLanguage: 'Dutch' },
  }
}

export function schemaBreadcrumb(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: `${SITE_URL}${item.url}` })),
  }
}

const AUTHORS: Record<string, string> = {
  'olav': 'Olav',
}

// Auteurspagina: maakt duidelijk wie Olav is en bij welke site hij hoort.
export function schemaAuteurspagina(slug: string, naam: string, foto: string) {
  const url = `${SITE_URL}/auteur/${slug}/`
  return {
    '@context': 'https://schema.org', '@type': 'ProfilePage', url, inLanguage: 'nl-NL',
    mainEntity: {
      '@type': 'Person', '@id': `${url}#persoon`, name: naam, url, image: `${SITE_URL}${foto}`,
      jobTitle: 'Eigenaar en tester',
      worksFor: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      sameAs: ['https://www.strava.com/athletes/120294424'],
    },
  }
}

function schemaAuthor(post: Post) {
  const name = AUTHORS[post.author]
  return name
    ? { '@type': 'Person', '@id': `${SITE_URL}/auteur/${post.author}/#persoon`, name, url: `${SITE_URL}/auteur/${post.author}/`, sameAs: ['https://www.strava.com/athletes/120294424'] }
    : { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
}

export function schemaArticle(post: Post) {
  return {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: post.title, description: post.metaDescription,
    ...(post.featuredImage && { image: `${SITE_URL}${post.featuredImage}` }),
    author: schemaAuthor(post),
    publisher: { '@type': 'Organization', name: SITE_NAME },
    datePublished: post.date, dateModified: post.lastmod || post.date,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}/` },
    inLanguage: 'nl-NL',
  }
}

export function schemaReview(post: Post) {
  return {
    '@context': 'https://schema.org', '@type': 'Review',
    name: post.title,
    itemReviewed: {
      '@type': 'Product',
      name: post.title,
    },
    author: schemaAuthor(post),
    publisher: { '@type': 'Organization', name: SITE_NAME },
    datePublished: post.date, dateModified: post.lastmod || post.date,
    ...(post.rating && { reviewRating: { '@type': 'Rating', ratingValue: post.rating.toString(), bestRating: '10' } }),
    inLanguage: 'nl-NL',
  }
}

export function schemaFAQ(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  }
}

// Deelvoorbeeld voor vaste pagina's: eigen titel en eigen adres in plaats van die van de homepage.
export function paginaOpenGraph(title: string, description: string, pad: string, afbeelding = '/images/og-default.png') {
  return {
    openGraph: {
      title, description, url: `${SITE_URL}${pad}`, siteName: SITE_NAME, locale: 'nl_NL', type: 'website' as const,
      images: [{ url: `${SITE_URL}${afbeelding}`, width: 1200, height: 630, alt: title }],
    },
  }
}

export function buildOpenGraph(post: Post) {
  return {
    title: post.metaTitle, description: post.metaDescription,
    url: `${SITE_URL}/blog/${post.slug}/`,
    siteName: SITE_NAME, locale: 'nl_NL', type: 'article',
    publishedTime: post.date, modifiedTime: post.lastmod || post.date,
    images: post.featuredImage ? [{ url: post.featuredImage, width: 1200, height: 630, alt: post.imageAlt || post.title }] : [{ url: `${SITE_URL}/images/og-default.png` }],
  }
}
