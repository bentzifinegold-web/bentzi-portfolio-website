'use client'

import Link from 'next/link'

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

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '40px' }}>Cutting Board</h1>

      <div style={{ maxWidth: '640px', margin: '0 auto', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
        <img
          src="/images/cutting-board-1.jpg"
          alt="Handmade wooden cutting board with a curved inlay stripe"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>
    </main>
  )
}
