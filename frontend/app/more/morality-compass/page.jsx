'use client'

import Link from 'next/link'

const images = [
  { src: '/images/morality-compass-hero.jpg', alt: 'Morality Compass with box, on antique map' },
  { src: '/images/morality-compass.jpg', alt: 'Morality Compass, exhibited 2025' },
  { src: '/images/morality-compass-box.jpg', alt: 'Engraved walnut box lid on antique map' },
  { src: '/images/morality-compass-face.jpg', alt: 'Compass face with laser-engraved values' },
  { src: '/images/morality-compass-process.jpg', alt: 'Process: turned wood circles and ring before assembly' },
]

export default function MoralityCompassPage() {
  return (
    <main className="more-page" style={{ padding: '48px 48px 80px' }}>
      <Link
        href="/more"
        style={{ display: 'inline-block', marginBottom: '36px', fontSize: '14px', color: '#555', textDecoration: 'none', opacity: 0.9 }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}
      >
        ← Other Work
      </Link>

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Morality Compass</h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '40px' }}>Poplar, acrylic &amp; metal wire &nbsp;·&nbsp; 2025</p>

      <div className="modal-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #E8E8E8' }}>
        {[
          { label: 'The Brief', body: 'Create an artifact that, if discovered 100 years from now, would speak to who we are and what we value.' },
          { label: 'The Idea', body: 'A morality compass: even after I\'m gone, the people I love will still have something to guide them in virtue and decision making.' },
          { label: 'Craft', body: 'Poplar, acrylic, and metal wire. Laser-cut face and case decoration. Case and compass handmade.' },
        ].map(({ label, body }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{label}</div>
            <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.6, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {images.map((img, i) => (
          <div
            key={i}
            style={{
              gridColumn: i === 0 ? '1 / -1' : undefined,
              aspectRatio: i === 0 ? '16/9' : '4/3',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#F5F5F5',
            }}
          >
            <img
              src={img.src}
              alt={img.alt}
              style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </main>
  )
}
