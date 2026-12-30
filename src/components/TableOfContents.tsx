'use client'
import { useEffect, useState } from 'react'

import { kopId, type Kop } from '@/lib/koppen'

export function TableOfContents({ start = [] }: { start?: Kop[] }) {
  const [items, setItems] = useState<Kop[]>(start)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    // Geef alle h2/h3 een id als ze er nog geen hebben
    const headings = Array.from(document.querySelectorAll('article .prose h2, article .prose h3'))
    
    headings.forEach(h => {
      if (!h.id) {
        h.id = kopId(h.textContent || '')
      }
    })

    const tocItems: Kop[] = headings
      .filter(h => h.id && h.textContent)
      .map(h => ({
        id: h.id,
        text: h.textContent || '',
        level: parseInt(h.tagName[1])
      }))

    // alleen bijwerken als de pagina andere koppen heeft dan de server al toonde
    setItems(oud => JSON.stringify(oud) === JSON.stringify(tocItems) ? oud : tocItems)

    if (tocItems.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-10% 0px -80% 0px' }
    )

    headings.forEach(h => observer.observe(h))
    return () => observer.disconnect()
  }, [])

  if (items.length < 3) return null

  return (
    <nav aria-label="Inhoud" className="toc not-prose my-6 rounded-2xl bg-gray-50 p-6">
      <p className="mb-3 text-sm font-semibold text-gray-900">
        Inhoud
      </p>
      <ol className="space-y-1.5 list-none m-0 p-0">
        {items.map((item, i) => (
          <li key={`${i}-${item.id}`} className={item.level === 3 ? 'hidden pl-4 sm:block' : ''}>
            <a
              href={`#${item.id}`}
              className={`text-sm no-underline transition-colors ${
                active === item.id
                  ? 'font-semibold text-red-600'
                  : 'text-gray-700 hover:text-red-600'
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
