'use client'

import { useState, useEffect } from 'react'

const projects = [
  {
    id: 2,
    title: 'Ascent',
    year: '2025',
    subtitle: 'Climbing Hand Stretcher',
    description: 'Ascent is a hand stretcher designed for rock climbers: to warm up before a session, manage fatigue mid-climb, and recover after. Its lasercut chipboard lattice massages and stretches the hand to restore grip strength.',
    materials: ['Chipboard', 'Digital Manufacturing'],
    techniques: ['Digital Design', 'CNC Fabrication', 'Ergonomic Engineering'],
    images: ['/images/IMG_8330.jpg', '/images/ascent-packaging-back.jpg', '/images/ascent-sketches.png', '/images/ascent-refined-sketches.webp', '/images/ascent-hand-flat.jpg', '/images/ascent-hand-squeeze.jpg', '/images/ascent-lifestyle.jpg', '/images/ascent-context.jpg'],
    wordmark: '/images/ascent-wordmark.webp',
    wordmarkPillStyle: { maxHeight: '7px' },
  },
  {
    id: 4,
    title: 'Hitch',
    year: '2026',
    subtitle: 'Zipper Pull Aid',
    description: 'Hitch is a 3D-printed zipper pull extension for people with limited hand mobility. It clips onto any existing zipper tab and provides a large, easy-to-grip handle, restoring independence with everyday clothing.',
    materials: ['PLA', '3D Printing'],
    techniques: ['Assistive Design', 'Rapid Prototyping', 'Digital Manufacturing'],
    wordmark: '/images/hitch/00-wordmark.png',
    wordmarkStyle: { marginLeft: '-25px', width: 'calc(100% + 25px)' },
    wordmarkPillStyle: { maxHeight: '15px' },
    images: [
      '/images/hitch/03-product-front.webp',
      '/images/hitch/02-in-use-hand.webp',
      '/images/hitch/05-flat-lay-colors.webp',
      '/images/hitch/01-context-jacket.webp',
      '/images/hitch/04-product-angle.webp',
    ],
  },
  {
    id: 3,
    title: 'Slipstream',
    year: '2026',
    subtitle: 'Desk Clock',
    description: 'A desk clock drawn from the 1940 Graham Model 108 Sharknose. Two sliding indicators replace the traditional face: one for hours, one for minutes. Manual, period-specific, Riviera Blue.',
    materials: ['Aluminum', 'Chrome'],
    techniques: ['Fusion 360', 'Concept Rendering'],
    images: [
      '/images/slipstream/01-hero-front-three-quarter.jpg',
      '/images/slipstream/02-desk-scene-top-down.webp',
      '/images/slipstream/09-research-spread-11x17.webp',
      '/images/slipstream/sketches-new.jpg',
      '/images/slipstream/sketches-composite.png',
      '/images/slipstream/07-louver-detail-crop.jpg',
      '/images/slipstream/04-desk-scene-wood.jpg',
      '/images/slipstream/05-studio-pair-white.jpg',
    ],
    wordmark: '/images/slipstream/00-wordmark.png',
    wordmarkPill: '/images/slipstream/00-wordmark-pill.png',
    wordmarkPillStyle: { maxHeight: '30px' },
    dividers: [{ beforeIndex: 6, label: 'Earlier iteration' }],

  },
]

function ProjectCard({ project, onClick }) {
  const [hovered, setHovered] = useState(false)
  const hasMultiple = project.images.length > 1

  return (
    <div
      onClick={onClick}
      style={{ display: 'block', padding: '100px 0 80px', cursor: 'pointer' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          className="card-image-wrapper"
          style={{ position: 'relative', width: '45%' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {hasMultiple && (
            <>
              <img
                src={project.images[2] || project.images[1]}
                alt=""
                style={{
                  position: 'absolute',
                  width: '75%',
                  height: 'auto',
                  top: '-5%',
                  right: '-10%',
                  objectFit: 'cover',
                  opacity: hovered ? 1 : 0,
                  transform: hovered ? 'translate(0,0) rotate(3deg)' : 'translate(10px, 10px) rotate(3deg)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                  zIndex: 1,
                  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                }}
              />
              <img
                src={project.images[1]}
                alt=""
                style={{
                  position: 'absolute',
                  width: '70%',
                  height: 'auto',
                  bottom: '-8%',
                  left: '-8%',
                  objectFit: 'cover',
                  opacity: hovered ? 1 : 0,
                  transform: hovered ? 'translate(0,0) rotate(-2deg)' : 'translate(-10px, 10px) rotate(-2deg)',
                  transition: 'opacity 0.4s ease 0.05s, transform 0.4s ease 0.05s',
                  zIndex: 1,
                  boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
                }}
              />
            </>
          )}
          <img
            src={project.images[0]}
            alt={project.title}
            style={{
              position: 'relative',
              width: '100%',
              height: 'auto',
              display: 'block',
              zIndex: 2,
              boxShadow: hovered ? '0 8px 40px rgba(0,0,0,0.1)' : '0 2px 12px rgba(0,0,0,0.04)',
              transform: hovered ? 'scale(1.02)' : 'scale(1)',
              transition: 'box-shadow 0.3s, transform 0.4s cubic-bezier(0.34, 1.2, 0.64, 1)',
            }}
          />
        </div>
        <div className="card-image-wrapper" style={{
          width: '45%',
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: '20px',
          fontSize: '11px',
          letterSpacing: '0.03em',
          color: '#999',
        }}>
          <span style={{ color: '#111', fontWeight: 500 }}>{project.title}</span>
          <span>{project.year} · {project.subtitle}</span>
        </div>
      </div>
    </div>
  )
}

function CircleButton({ onClick, disabled, children }) {
  return (
    <button className="btn-circle" onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

function ProjectModal({ project, closing, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const [titleHovered, setTitleHovered] = useState(false)

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, hasPrev, hasNext, onPrev, onNext])

  return (
    <div
      className={`${closing ? 'modal-closing' : 'modal-spring'} modal-outer`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        backgroundColor: '#EFEFED',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 48px 48px',
      }}
      onClick={onClose}
    >
      {/* Floating toolbar */}
      <div
        className="modal-pill"
        style={{
          position: 'fixed',
          top: '64px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          height: '40px',
          gap: '2px',
          backgroundColor: '#fff',
          borderRadius: '999px',
          padding: '0 8px',
          boxShadow: '0 2px 20px rgba(0,0,0,0.12)',
          zIndex: 600,
        }}
        onClick={e => e.stopPropagation()}
      >
        <CircleButton onClick={onPrev} disabled={!hasPrev}>
          <span className="chevron-left" />
        </CircleButton>

        <span
          style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 8px', height: '40px', minWidth: '60px' }}
          onMouseEnter={() => setTitleHovered(true)}
          onMouseLeave={() => setTitleHovered(false)}
        >
          <span style={{
            fontSize: '11px',
            letterSpacing: '0.04em',
            color: '#111',
            whiteSpace: 'nowrap',
            opacity: titleHovered && project.wordmark ? 0 : 1,
            transition: 'opacity 0.2s ease',
          }}>
            {project.title}
          </span>
          {project.wordmark && (
            <img
              src={project.wordmarkPill || project.wordmark}
              alt={project.title}
              style={{
                position: 'absolute',
                height: 'auto',
                maxHeight: '13px',
                width: 'auto',
                maxWidth: '72px',
                opacity: titleHovered ? 1 : 0,
                transition: 'opacity 0.2s ease',
                ...project.wordmarkPillStyle,
              }}
            />
          )}
        </span>

        <CircleButton onClick={onNext} disabled={!hasNext}>
          <span className="chevron-right" />
        </CircleButton>

        <div style={{ width: '1px', height: '18px', backgroundColor: '#E0E0E0', margin: '0 4px', flexShrink: 0 }} />

        <CircleButton onClick={onClose}>✕</CircleButton>
      </div>

      {/* Fixed description — left side */}
      <div
        className="modal-sidebar"
        style={{
          position: 'fixed',
          left: '40px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '180px',
          zIndex: 550,
          borderLeft: '1px solid #D0D0D0',
          paddingLeft: '20px',
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontSize: '11px', letterSpacing: '0.03em', color: '#555', marginBottom: '8px', fontWeight: 500 }}>
          {project.year} · {project.subtitle}
        </div>
        {project.wordmark ? (
          <img src={project.wordmark} alt={project.title} style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '16px', ...project.wordmarkStyle }} />
        ) : (
          <div style={{ fontSize: '13px', fontWeight: 500, color: '#111', marginBottom: '16px' }}>
            {project.title}
          </div>
        )}
        <p style={{ fontSize: '12px', lineHeight: '1.8', color: '#555' }}>
          {project.description}
        </p>
      </div>

      {/* Scrollable images */}
      <div
        className="hide-scrollbar modal-scroll"
        style={{ maxWidth: '680px', width: '100%', overflowY: 'auto', maxHeight: 'calc(100vh - 168px)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Mobile-only description */}
        <div className="modal-mobile-desc" style={{ display: 'none', paddingBottom: '20px', marginBottom: '4px', borderBottom: '1px solid #D0D0D0' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.03em', color: '#555', marginBottom: '8px', fontWeight: 500 }}>
            {project.year} · {project.subtitle}
          </div>
          {project.wordmark ? (
            <img src={project.wordmark} alt={project.title} style={{ width: '60%', height: 'auto', display: 'block', marginBottom: '12px' }} />
          ) : (
            <div style={{ fontSize: '13px', fontWeight: 500, color: '#111', marginBottom: '12px' }}>{project.title}</div>
          )}
          <p style={{ fontSize: '12px', lineHeight: '1.8', color: '#555' }}>{project.description}</p>
        </div>

        {project.images.map((src, i) => (
          <div key={i}>
            {project.dividers?.find(d => d.beforeIndex === i) && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                margin: '32px 0 16px',
              }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#BDBDBD' }} />
                <span style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', whiteSpace: 'nowrap', fontWeight: 500 }}>
                  {project.dividers.find(d => d.beforeIndex === i).label}
                </span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#BDBDBD' }} />
              </div>
            )}
            <img
              src={src}
              alt={`${project.title} ${i + 1}`}
              style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '16px' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const [selected, setSelected] = useState(null)
  const [closing, setClosing] = useState(false)

  const closeModal = () => {
    setClosing(true)
    setTimeout(() => { setSelected(null); setClosing(false) }, 200)
  }

  useEffect(() => {
    window.addEventListener('nav-home', closeModal)
    return () => window.removeEventListener('nav-home', closeModal)
  }, [])

  const idx = selected ? projects.findIndex(p => p.id === selected.id) : -1

  return (
    <main>
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} onClick={() => setSelected(p)} />
      ))}

      {selected && (
        <ProjectModal
          project={selected}
          closing={closing}
          onClose={closeModal}
          hasPrev={idx > 0}
          hasNext={idx < projects.length - 1}
          onPrev={() => setSelected(projects[idx - 1])}
          onNext={() => setSelected(projects[idx + 1])}
        />
      )}
    </main>
  )
}
