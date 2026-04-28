'use client'

export default function PremiumBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" style={{ contain: 'paint' }}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feBlend in="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
      </svg>

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0"
        style={{ filter: 'url(#noise)', opacity: 0.05, background: '#E0E0E0' }}
      />

      {/* Blob 1 — top right */}
      <div
        className="absolute"
        style={{
          width: 600,
          height: 600,
          top: '-200px',
          right: '-150px',
          background: 'radial-gradient(circle, #B7410E 0%, transparent 70%)',
          opacity: 0.18,
          filter: 'blur(80px)',
          willChange: 'transform',
          animation: 'blob1 18s ease-in-out infinite',
        }}
      />

      {/* Blob 2 — bottom left */}
      <div
        className="absolute"
        style={{
          width: 500,
          height: 500,
          bottom: '-100px',
          left: '-100px',
          background: 'radial-gradient(circle, #B7410E 0%, transparent 70%)',
          opacity: 0.12,
          filter: 'blur(100px)',
          willChange: 'transform',
          animation: 'blob2 22s ease-in-out infinite',
        }}
      />

      {/* Blob 3 — center */}
      <div
        className="absolute"
        style={{
          width: 400,
          height: 400,
          top: '40%',
          left: '35%',
          background: 'radial-gradient(circle, #B7410E 0%, transparent 70%)',
          opacity: 0.07,
          filter: 'blur(120px)',
          willChange: 'transform',
          animation: 'blob3 26s ease-in-out infinite',
        }}
      />
    </div>
  )
}
