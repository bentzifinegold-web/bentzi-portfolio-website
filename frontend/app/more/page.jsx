'use client'

import Link from 'next/link'

const items = [
  {
    title: 'Photography',
    subtitle: 'Drone & travel',
    image: '/images/photo-steelworks-interior.jpg',
    href: '/photography',
  },
  {
    title: 'Peninsula Bridge',
    subtitle: 'Web platform design',
    image: '/images/peninsula-bridge/cover.jpg',
    href: '/more/peninsula-bridge',
  },
  {
    title: 'Coffee Table',
    image: '/images/table.jpg',
    href: '/more/table',
  },
  {
    title: 'Morality Compass',
    subtitle: 'Poplar, acrylic & metal wire',
    image: '/images/morality-compass-hero.jpg',
    href: '/more/morality-compass',
  },
  {
    title: 'Chess Board',
    subtitle: 'Mahogany & maple',
    image: '/images/chess-board-card.jpg',
    href: '/more/chess-board',
  },
  {
    title: 'Cutting Boards',
    image: '/images/cutting-board-card.jpg',
    href: '/more/cutting-board',
  },
]

export default function MakingPage() {
  return (
    <main className="more-page" style={{ padding: '48px 48px 80px' }}>
<div className="making-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
        {items.map((item) => (
          <Link key={item.title} href={item.href} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
            <div style={{ aspectRatio: '16/9', overflow: 'hidden', borderRadius: '6px', marginBottom: '14px', backgroundColor: '#F5F5F5' }}>
              {!item.image ? (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', color: '#999', letterSpacing: '0.04em' }}>Photos coming soon</div>
              ) : (
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              )}
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>{item.title}</div>
            {item.subtitle && <div style={{ fontSize: '13px', color: '#666', marginTop: '3px' }}>{item.subtitle}</div>}
          </Link>
        ))}
      </div>
    </main>
  )
}
