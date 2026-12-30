'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CATEGORIES } from '@/lib/categories'

export function Header() {
  const [open, setOpen] = useState(false)
  // Escape sluit het menu
  useEffect(() => {
    if (!open) return
    const sluit = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', sluit)
    return () => window.removeEventListener('keydown', sluit)
  }, [open])

  const navItems = Object.entries(CATEGORIES).map(([slug, { label }]) => ({
    href: `/categorie/${slug}/`,
    label,
  }))

  return (
    <header className="balk sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-[52px] flex items-center justify-between">

        <Link href="/" className="merk font-black text-xl text-gray-900 no-underline hover:no-underline">
          fiets<span className="text-brand-red">voeter</span>.nl
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-[13px] text-gray-800 px-3 py-1 rounded hover:text-brand-red transition-colors no-underline hover:no-underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/blog/"
          className="druk hidden md:block text-[13px] font-medium bg-brand-red text-white px-4 py-1.5 rounded-full hover:no-underline no-underline whitespace-nowrap hover:bg-brand-red-dark hover:text-white"
        >
          Alle reviews
        </Link>

        <button
          className="md:hidden p-3 -mr-3 text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={open}
          aria-controls="mobiel-menu"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            {open
              ? <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
              : <path strokeLinecap="round" d="M3 6h18M3 12h18M3 18h18" />
            }
          </svg>
        </button>
      </div>

      <div id="mobiel-menu" className="menu md:hidden" data-open={open}>
        <div className="px-4 flex flex-col">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-2xl font-semibold tracking-tight text-gray-800 py-2.5 no-underline hover:text-brand-red"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/blog/"
            onClick={() => setOpen(false)}
            className="druk mt-4 mb-6 text-center font-medium bg-brand-red text-white py-3 rounded-full no-underline hover:text-white"
          >
            Alle reviews
          </Link>
        </div>
      </div>
    </header>
  )
}