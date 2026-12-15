'use client'

import Link from 'next/link'

const images = [
  { src: '/images/chess-board.jpg', alt: 'Finished chess board held in the shop', caption: 'The finished board.' },
  { src: '/images/chess-board-detail.jpg', alt: 'Close-up of the glued squares', caption: 'My table saw cuts were not perfectly square, so small gaps showed up between the squares. I filled them with a mix of sawdust and wood glue.' },
  { src: '/images/chess-board-process.jpg', alt: 'Glued-up board on the bench before the border', pos: '0% center', caption: 'The squares glued up before the border went on.' },
]

export default function ChessBoardPage() {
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

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Chess Board</h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '40px' }}>Mahogany &amp; maple</p>

      <div className="modal-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #E8E8E8' }}>
        {[
          { label: 'The Story', body: 'My great grandfather\'s chessboard is part of our family, and I have been playing on it since I was a kid.' },
          { label: 'The Idea', body: 'I wanted to build one to add to the collection, so maybe my great grandkids will get to play on it someday.' },
          { label: 'Craft', body: 'I cut the mahogany and maple squares, glued them together, then glued on the border and rounded off the edges.' },
        ].map(({ label, body }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{label}</div>
            <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.6, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'start' }}>
        {images.map((img, i) => (
          <div key={i}>
            <div style={{ aspectRatio: '5/6', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
              <img src={img.src} alt={img.alt} style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: img.pos || 'center' }} />
            </div>
            {img.caption && <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6, margin: '12px 0 0' }}>{img.caption}</p>}
          </div>
        ))}
      </div>
    </main>
  )
}
