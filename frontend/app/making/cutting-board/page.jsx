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

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Cutting Board</h1>
      <p style={{ fontSize: '14px', color: '#888', marginBottom: '40px' }}>Hardwood &amp; resin</p>
    </main>
  )
}
