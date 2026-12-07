'use client'

import Link from 'next/link'

const images = [
  { src: '/images/cutting-board-1.jpg', alt: 'Paddle-style cutting board with a curved inlay stripe', caption: 'Paddle board with a curved inlay stripe.' },
  { src: '/images/cutting-board-2.jpg', alt: 'Organically shaped maple cutting board with a mahogany inlay', caption: 'Maple with a mahogany inlay and a hole for hanging.' },
]

export default function CuttingBoardPage() {
  return (
    <main style={{ padding: '48px 48px 80px' }}>
      <Link
        href="/making"
        style={{ display: 'inline-block', marginBottom: '36px', fontSize: '14px', color: '#555', textDecoration: 'none', opacity: 0.9 }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}
      >
        ← More
      </Link>

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '40px' }}>Cutting Boards</h1>

      <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', alignItems: 'start' }}>
        {images.map((img) => (
          <div key={img.src}>
            <div style={{ borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#888', marginTop: '10px', lineHeight: 1.5 }}>{img.caption}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
