import React from 'react'

// Zet **vet** en [tekst](/pad) in korte teksten om, zodat bezoekers geen opmaakcodes zien.
export function inlineMd(text: string): React.ReactNode[] {
  return String(text ?? '').split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i}>{inlineMd(bold[1])}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/)
    if (link) return <a key={i} href={link[2]} className="underline">{link[1]}</a>
    return part
  })
}
