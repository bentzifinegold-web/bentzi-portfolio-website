'use client'

import Link from 'next/link'

const items = [
  {
    title: 'Photography',
    subtitle: 'Drone & travel',
    image: '/images/DJI_0207.JPG',
    href: '/photography',
  },
  {
    title: 'Websites',
    subtitle: 'Design & development',
    image: null,
    href: '#',
  },
]

export default function MakingPage() {
  return (
    <main style={{ padding: '48px 48px 80px' }}>
      <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#555', fontWeight: 500, marginBottom: '40px' }}>Making</div>
      <div className="making-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
        {items.map((item) => (
          <Link key={item.title} href={item.href} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
            <div style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: '6px', marginBottom: '14px', backgroundColor: '#F5F5F5' }}>
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>{item.title}</div>
            <div style={{ fontSize: '13px', color: '#888', marginTop: '3px' }}>{item.subtitle}</div>
          </Link>
        ))}
      </div>
    </main>
  )
}
