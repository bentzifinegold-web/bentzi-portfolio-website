'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const images = [
  { id: 1,  src: '/images/hero-image.jpg.jpg' },
  { id: 2,  src: '/images/DJI_0202.JPG' },
  { id: 3,  src: '/images/DJI_0207.JPG' },
  { id: 4,  src: '/images/DJI_0220.JPG' },
  { id: 5,  src: '/images/DJI_0224.JPG' },
  { id: 6,  src: '/images/DJI_0289-EDIT-EDIT-2.jpg' },
  { id: 7,  src: '/images/DJI_0496.jpg' },
  { id: 8,  src: '/images/IDG_20260308_185709_138.jpg' },
  { id: 11, src: '/images/IMG_0484_Original.JPG' },
  { id: 12, src: '/images/dji_fly_20240509_142858_204_1715257764381_photo_optimized.jpg' },
  { id: 13, src: '/images/dji_fly_20240512_164816_234_1715525309985_photo_optimized.jpg' },
  { id: 14, src: '/images/dji_fly_20240804_103328_291_1722782050836_photo_optimized.jpg' },
  { id: 17, src: '/images/dji_fly_20240811_084250_326_1723380215869_photo_optimized.jpg' },
  { id: 16, src: '/images/dji_fly_20240804_105852_309_1722783539639_photo_optimized.jpg' },
  { id: 15, src: '/images/dji_fly_20240804_105736_307_1722783467519_photo_optimized.jpg' },
  { id: 18, src: '/images/photo-beach.jpg' },
  { id: 19, src: '/images/photo-marsh.jpg' },
  { id: 20, src: '/images/photo-sandbar.jpg' },
  { id: 21, src: '/images/photo-steelworks-exterior.jpg' },
  { id: 22, src: '/images/photo-steelworks-interior.jpg' },
]

function Lightbox({ image, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="modal-spring"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        backgroundColor: '#EFEFED',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 32px 32px',
      }}
    >
      <div
        style={{ position: 'fixed', top: '62px', left: '32px', zIndex: 800 }}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', padding: 0 }}
          onMouseEnter={e => e.currentTarget.style.color = '#111'}
          onMouseLeave={e => e.currentTarget.style.color = '#555'}>
          <span style={{ display: 'inline-block', width: '10px', height: '10px', borderLeftWidth: '1.5px', borderBottomWidth: '1.5px', borderStyle: 'solid', borderColor: 'currentColor', borderRight: 'none', borderTop: 'none', transform: 'rotate(45deg)', marginRight: '2px' }} />
          Back
        </button>
      </div>
      <img
        src={image.src}
        alt=""
        style={{ maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain', display: 'block' }}
        onClick={e => e.stopPropagation()}
      />
    </div>
  )
}

export default function Photography() {
  const [selected, setSelected] = useState(null)

  const [ratios, setRatios] = useState({})

  useEffect(() => {
    images.forEach((img) => {
      const el = new window.Image()
      el.onload = () => setRatios((r) => ({ ...r, [img.id]: el.naturalHeight / el.naturalWidth }))
      el.src = img.src
    })
  }, [])

  // Masonry: put each photo (in order) into the currently shortest column so
  // everything sits as high as possible and the bottoms end up even.
  const cols = [[], [], []]
  const heights = [0, 0, 0]
  images.forEach((img, i) => {
    const h = ratios[img.id] ?? 0.75
    const target = Object.keys(ratios).length < images.length ? i % 3 : heights.indexOf(Math.min(...heights))
    cols[target].push(img)
    heights[target] += h
  })
  const [col1, col2, col3] = cols

  const renderCol = (col) => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {col.map((image) => (
        <div
          key={image.id}
          onClick={() => setSelected(image)}
          style={{ cursor: 'pointer', overflow: 'hidden', backgroundColor: '#f5f5f5' }}
        >
          <img
            src={image.src}
            alt=""
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              transition: 'transform 0.6s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
      ))}
    </div>
  )

  return (
    <main style={{ minHeight: '100vh', padding: '80px 32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '48px' }}>
        <Link href="/making" style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
          onMouseEnter={e => e.currentTarget.style.color = '#111'}
          onMouseLeave={e => e.currentTarget.style.color = '#555'}>
          <span style={{ display: 'inline-block', width: '10px', height: '10px', borderLeftWidth: '1.5px', borderBottomWidth: '1.5px', borderStyle: 'solid', borderColor: 'currentColor', borderRight: 'none', borderTop: 'none', transform: 'rotate(45deg)', marginRight: '2px' }} />
          More
        </Link>
      </div>

      <div className="photo-grid" style={{ display: 'flex', gap: '4px', alignItems: 'flex-start' }}>
        {renderCol(col1)}
        {renderCol(col2)}
        {renderCol(col3)}
      </div>

      {/* Lightbox */}
      {selected && (
        <Lightbox image={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}
