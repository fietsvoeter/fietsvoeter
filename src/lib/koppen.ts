import type { ReactNode } from 'react'

export interface Kop { id: string; text: string; level: number }

export function kopId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function kopTekst(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (Array.isArray(node)) return node.map(kopTekst).join('')
  if (typeof node === 'object') return kopTekst((node as any).props?.children)
  return String(node)
}

// Haalt de koppen uit de MDX, zodat de inhoudsopgave al in de HTML staat (ook voor zoekmachines en AI-bots).
export function koppenUit(mdx: string): Kop[] {
  const uit: Kop[] = []
  const zet = (text: string, level: number) => {
    const t = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/[*`]/g, '').trim()
    if (t) uit.push({ id: kopId(t), text: t, level })
  }
  for (const m of mdx.matchAll(/^(#{2,3})[ \t]+(.+)$|<FAQ\b[\s\S]*?\/>/gm)) {
    if (m[1]) { zet(m[2], m[1].length); continue }
    zet('Veelgestelde vragen', 2)
    for (const v of m[0].matchAll(/\bq(?:uestion)?["']?\s*:\s*"((?:[^"\\]|\\.)*)"/g)) zet(v[1].replace(/\\"/g, '"'), 3)
  }
  return uit
}
