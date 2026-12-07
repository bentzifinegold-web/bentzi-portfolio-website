'use client'

import Link from 'next/link'

const buildImages = [
  { src: '/images/table-shelf.jpg', alt: 'Slatted lower shelf assembled as a panel', caption: 'The lower shelf, assembled as a slatted panel.' },
  { src: '/images/table-frame.jpg', alt: 'Table frame and shelf on sawhorses', caption: 'The frame and shelf on sawhorses.' },
  { src: '/images/table-sanding.jpg', alt: 'Table frame on sawhorses with a sander on top', caption: 'The frame, ready for sanding.' },
]

export default function TablePage() {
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

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Table</h1>
      <p style={{ fontSize: '14px', color: '#888', marginBottom: '40px' }}>Coffee table</p>

      <div className="modal-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #E8E8E8' }}>
        {[
          { label: 'The Story', body: 'My mom found a handcrafted coffee table on Etsy and asked me to recreate it.' },
          { label: 'The Build', body: 'I built it from lumber, with an angled leg frame and a slatted lower shelf.' },
          { label: 'Finish', body: 'I wire brushed the wood, then painted on many coats of black tea and vinegar to age it artificially.' },
        ].map(({ label, body }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{label}</div>
            <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.6, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      <div style={{ aspectRatio: '16/9', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5', marginBottom: '16px' }}>
        <img
          src="/images/table.jpg"
          alt="Finished coffee table in front of a gray couch"
          style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center 100%' }}
        />
      </div>

      <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'start' }}>
        {buildImages.map((img) => (
          <div key={img.src}>
            <div style={{ aspectRatio: '5/6', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} />
            </div>
            <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6, margin: '12px 0 0' }}>{img.caption}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
