'use client'

interface ScoreProps {
  score?: number | string
  label?: string
  value?: number | string
}

export function Score({ score, label, value }: ScoreProps) {
  // Coerceer altijd naar number — MDX geeft JSX-expressies soms als string door
  const raw = score ?? value ?? 0
  const num = typeof raw === 'string' ? parseFloat(raw) : raw
  const safe = isNaN(num) ? 0 : num
  const pct = Math.round((safe / 10) * 100)

  const color = '#111827'

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        margin: '12px 0',
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '6px',
        fontFamily: 'inherit',
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: color,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
        }}
      >
        <span style={{ fontSize: '15px', fontWeight: 700, lineHeight: 1 }}>
          {safe.toFixed(1).replace('.', ',')}
        </span>
        <span style={{ fontSize: '12px', lineHeight: 1 }}>/10</span>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        {label && (
          <div
            style={{
              fontSize: '14px',
              fontWeight: 600,
              color: '#1e293b',
              marginBottom: '6px',
              lineHeight: 1.35,
            }}
          >
            {label}
          </div>
        )}
        <div
          style={{
            height: '6px',
            background: '#e2e8f0',
            borderRadius: '3px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${pct}%`,
              background: '#E2001A',
              borderRadius: '3px',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Score
