'use client'

import Link from 'next/link'

const projects = [
  { id: 2, title: 'Ascent', year: '2025', subtitle: 'Climbing Hand Stretcher', image: '/images/IMG_8330.jpg' },
  { id: 4, title: 'sTOOL', year: '2026', subtitle: 'Sculptural Shelving', image: '/images/stool.jpg' },
]

export default function ProjectsPage() {
  return (
    <main style={{ minHeight: '100vh', padding: '80px 32px' }}>
      <p style={{
        fontSize: '11px',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: '#999',
        marginBottom: '48px',
      }}>Projects</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.id}`} style={{ textDecoration: 'none' }}>
            <div style={{ overflow: 'hidden', backgroundColor: '#f5f5f5' }}>
              <div style={{ height: '55vw', maxHeight: '500px', overflow: 'hidden' }}>
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.6s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{
                padding: '16px 0 32px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                letterSpacing: '0.03em',
                color: '#777',
              }}>
                <span style={{ color: '#111', fontWeight: 500 }}>{p.title}</span>
                <span>{p.year} · {p.subtitle}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
