'use client'

import { useState } from 'react'
import Link from 'next/link'

const projects = [
  {
    id: 2,
    title: 'Ascent',
    year: '2025',
    description: 'Ascent is a chipboard climbing hand stretcher, designed and manufactured using digital technology. It is designed for rock climbers to stretch their hands and recoup their grip strength. The precision digital design allows for optimal ergonomic support while maintaining the lightweight, durable properties of chipboard construction.',
    materials: ['Chipboard', 'Digital Manufacturing'],
    techniques: ['Digital Design', 'CNC Fabrication', 'Ergonomic Engineering'],
    links: [
      { label: 'View Project', url: 'https://drive.google.com/file/d/1Jaz2Saor1XhdvinMiZkwEgT8Z1YsZcKn/view?usp=share_link' },
    ],
    images: ['/images/IMG_8330.jpg', '/images/IMG_8331.jpg', '/images/IMG_8351.jpg', '/images/IMG_8362.jpg'],
  },
  {
    id: 4,
    title: 'sTOOL',
    year: '2026',
    description: 'Stool is a sculptural shelving piece combining navy blue and white plywood construction with geometric patterned shelves. The organic curved form creates a dynamic structure that is both functional and artistic, demonstrating advanced material manipulation and precision digital fabrication techniques.',
    materials: ['Plywood', 'Paint', 'Patterned Paper'],
    techniques: ['Digital Design', 'CNC Fabrication', 'Mixed Media'],
    images: ['/images/stool.jpg'],
  },
]

const label = {
  fontSize: '10px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: '#999',
  marginBottom: '10px',
}

const value = {
  fontSize: '13px',
  color: '#333',
  lineHeight: '1.6',
}

export default function ProjectPage({ params }) {
  const projectId = parseInt(params.id)
  const project = projects.find((p) => p.id === projectId)
  const [imageIndex, setImageIndex] = useState(0)

  if (!project) {
    return (
      <main style={{ minHeight: '100vh', padding: '80px 32px' }}>
        <Link href="/" style={{ fontSize: '12px', color: '#999', textDecoration: 'none' }}>← Back</Link>
        <h1 style={{ marginTop: '32px', fontSize: '2rem' }}>Project not found</h1>
      </main>
    )
  }

  return (
    <main style={{ minHeight: '100vh', padding: '64px 32px' }}>
      <Link href="/" className="btn-pill" style={{ marginBottom: '48px', display: 'inline-flex' }}>
        ← Back
      </Link>

      {/* Title row */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 400, letterSpacing: '-0.02em', color: '#111', marginBottom: '6px' }}>
          {project.title}
        </h1>
        <p style={{ fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#999' }}>{project.year}</p>
      </div>

      {/* Main image */}
      <div style={{ width: '100%', height: '65vh', backgroundColor: '#f5f5f5', overflow: 'hidden', marginBottom: '8px' }}>
        <img
          key={imageIndex}
          src={project.images[imageIndex]}
          alt={`${project.title} ${imageIndex + 1}`}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>

      {/* Thumbnails */}
      {project.images.length > 1 && (
        <div style={{ display: 'flex', gap: '4px', marginBottom: '64px' }}>
          {project.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setImageIndex(idx)}
              style={{
                width: '72px',
                height: '72px',
                overflow: 'hidden',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                outline: idx === imageIndex ? '2px solid #111' : '2px solid transparent',
                outlineOffset: '1px',
                backgroundColor: '#f5f5f5',
              }}
            >
              <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: idx === imageIndex ? 1 : 0.4 }} />
            </button>
          ))}
        </div>
      )}

      {/* Details */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '80px', paddingTop: '48px', borderTop: '1px solid #EBEBEB' }}>
        {/* Description */}
        <div>
          <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#333' }}>{project.description}</p>
          {project.links && (
            <div style={{ display: 'flex', gap: '12px', marginTop: '40px', flexWrap: 'wrap' }}>
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '10px 20px',
                    border: '1px solid #111',
                    fontSize: '11px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#111',
                    textDecoration: 'none',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.4'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Meta */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {project.dimensions && (
            <div>
              <p style={label}>Dimensions</p>
              <p style={value}>{project.dimensions}</p>
            </div>
          )}
          {project.materials && (
            <div>
              <p style={label}>Materials</p>
              {project.materials.map((m) => <p key={m} style={value}>{m}</p>)}
            </div>
          )}
          {project.techniques && (
            <div>
              <p style={label}>Techniques</p>
              {project.techniques.map((t) => <p key={t} style={value}>{t}</p>)}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
