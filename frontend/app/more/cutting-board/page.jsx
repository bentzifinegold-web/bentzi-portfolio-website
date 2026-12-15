'use client'

import Link from 'next/link'

const images = [
  { src: '/images/cutting-board-1.jpg', alt: 'Cheese board with a curved inlay stripe', caption: 'Cheese board with a curved inlay stripe.' },
  { src: '/images/cutting-board-2.jpg', alt: 'Maple cutting board shaped like Manhattan, with a mahogany inlay for Central Park', caption: 'Maple in the rough shape of Manhattan, with a mahogany inlay for Central Park.' },
]

export default function CuttingBoardPage() {
  return (
    <main className="more-page" style={{ padding: '48px 48px 80px' }}>
      <Link
        href="/more"
        style={{ display: 'inline-block', marginBottom: '36px', fontSize: '14px', color: '#555', textDecoration: 'none', opacity: 0.9 }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}
      >
        ← More
      </Link>

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '16px' }}>Cutting Boards</h1>
      <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.7, marginBottom: '40px' }}>
        The Central Park inlay on the Manhattan board was the hardest part. I cleaned out the pocket by hand with chisels, which was new for me and a lot of fun. It left a few small gaps, so I filled them with maple sawdust and wood glue.
      </p>

      <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', alignItems: 'start' }}>
        {images.map((img) => (
          <div key={img.src}>
            <div style={{ borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#666', marginTop: '10px', lineHeight: 1.5 }}>{img.caption}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
