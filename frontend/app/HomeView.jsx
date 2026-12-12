'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { projects, imageAlts } from './work/data'

const SITE_TITLE = 'Bentzi Finegold'
const projectPath = (p) => `/work/${p.slug}`
const projectTitle = (p) => `${p.title} | ${SITE_TITLE}`

function ProjectCard({ project, onOpen, eager }) {
  const [hovered, setHovered] = useState(false)

  const handleClick = (e) => {
    // Let Cmd/Ctrl/Shift/middle-click open the project page in a new tab.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    onOpen(project)
  }

  return (
    <a
      href={projectPath(project)}
      className="project-card"
      onClick={handleClick}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={{ display: 'block', padding: '64px 0 48px', cursor: 'pointer', color: 'inherit', textDecoration: 'none' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div
          className="card-image-wrapper project-card-image"
          style={{ position: 'relative', width: '52%' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={project.images[0]}
            alt={imageAlts[project.images[0]] || project.title}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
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
        <div className="card-image-wrapper" style={{ width: '52%', marginTop: '16px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 600, color: '#111', letterSpacing: '-0.01em' }}>{project.title}</h2>
          <div style={{ fontSize: '12px', color: '#666', letterSpacing: '0.02em', marginTop: '4px' }}>{project.year} · {project.subtitle}</div>
          {project.tagline && <div style={{ fontSize: '12px', color: '#555', marginTop: '4px', lineHeight: 1.5 }}>{project.tagline}</div>}
          <div className="project-card-cta" style={{ fontSize: '12px', color: '#111', marginTop: '10px', fontWeight: 500 }}>View project <span aria-hidden="true">→</span></div>
        </div>
      </div>
    </a>
  )
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function ProjectModal({ project, closing, onClose, onPrev, onNext, hasPrev, hasNext, prevProject, nextProject }) {
  const scrollRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [project])

  // Move keyboard focus into the dialog when it opens (the dialog itself,
  // not the close button, so no focus ring appears on open).
  useEffect(() => {
    dialogRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
      // Keep Tab inside the dialog while it is open.
      if (e.key === 'Tab' && dialogRef.current) {
        const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
        else if (!dialogRef.current.contains(document.activeElement)) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, hasPrev, hasNext, onPrev, onNext])

  // Rendered on <body> so the close button can sit above the fixed nav.
  // (Inside <main>, the page fade-in animation traps everything below the nav.)
  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={project.title} tabIndex={-1} style={{ outline: 'none' }}>
      <div
        ref={scrollRef}
        className={`${closing ? 'modal-closing' : 'modal-spring'} modal-outer`}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 500,
          backgroundColor: '#EFEFED',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          paddingTop: '50px',
          paddingLeft: '48px',
          paddingRight: '48px',
          paddingBottom: '48px',
        }}
      >
        <div className="modal-scroll" style={{ maxWidth: '680px', width: '100%', margin: '0 auto', paddingTop: '32px' }}>
          <h2 className="visually-hidden">{project.title}</h2>

          {/* Hero image first, so the object leads */}
          <img
            src={project.images[0]}
            alt={imageAlts[project.images[0]] || project.title}
            style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '40px' }}
          />

          {/* Project intro header */}
          <div style={{ marginBottom: '40px', paddingBottom: '32px', borderBottom: '1px solid #D8D8D8' }}>
            {project.wordmark ? (
              <img src={project.wordmark} alt="" aria-hidden="true" style={{ height: project.wordmarkHeaderHeight || '44px', width: 'auto', display: 'block', marginBottom: '20px', marginLeft: project.wordmarkHeaderOffset || '0px' }} />
            ) : (
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#111', marginBottom: '16px' }}>{project.title}</div>
            )}
            <p style={{ fontSize: 'clamp(17px, 2.4vw, 22px)', fontWeight: 500, color: '#111', lineHeight: 1.5, marginBottom: '28px' }}>
              {project.description}
            </p>
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {project.materials?.length > 0 && (
                <div>
                  <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#595959', fontWeight: 500, marginBottom: '6px' }}>Materials</div>
                  <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.materials.join(', ')}</div>
                </div>
              )}
              {project.techniques?.length > 0 && (
                <div>
                  <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#595959', fontWeight: 500, marginBottom: '6px' }}>Methods</div>
                  <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.techniques.join(', ')}</div>
                </div>
              )}
              {project.team && (
                <div>
                  <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#595959', fontWeight: 500, marginBottom: '6px' }}>Team</div>
                  <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.team}</div>
                </div>
              )}
              <div>
                <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#595959', fontWeight: 500, marginBottom: '6px' }}>Year</div>
                <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.year}</div>
              </div>
            </div>

            {project.columns?.length > 0 && (
              <div className="modal-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginTop: '32px', paddingTop: '32px', borderTop: '1px solid #D8D8D8' }}>
                {project.columns.map((col, i) => (
                  <div key={i}>
                    <div style={{ fontWeight: 600, fontSize: '15px', color: '#111', marginBottom: '8px' }}>{col.label}:</div>
                    <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#444' }}>{col.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {(project.content || project.images.map(src => ({ type: 'image', src }))).filter((item, i) => {
            if (i === 0 && item.type === 'image' && item.src === project.images[0]) return false
            if (item.type !== 'text' || !item.label || !project.columns?.length) return true
            return !project.columns.some(col => col.label === item.label)
          }).map((item, i) => {
            if (item.type === 'image-pair') {
              return (
                <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  {item.images.map((src, j) => (
                    <img key={j} src={src} alt={imageAlts[src] || ''} loading="lazy" decoding="async" style={{ flex: 1, width: 0, height: 'auto', display: 'block', objectFit: 'cover' }} />
                  ))}
                </div>
              )
            }
            if (item.type === 'text') {
              return (
                <div key={i} style={{ margin: '40px 0 32px', paddingLeft: '20px', borderLeft: '1px solid #C8C8C8' }}>
                  {item.label && (
                    <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#595959', fontWeight: 500, marginBottom: '10px' }}>
                      {item.label}
                    </div>
                  )}
                  <p style={{ fontSize: '15px', lineHeight: '1.85', color: '#444' }}>{item.body}</p>
                </div>
              )
            }
            return (
              <div key={i}>
                {project.dividers?.find(d => d.beforeIndex === i) && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '32px 0 16px' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#BDBDBD' }} />
                    <span style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#555', whiteSpace: 'nowrap', fontWeight: 500 }}>
                      {project.dividers.find(d => d.beforeIndex === i).label}
                    </span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#BDBDBD' }} />
                  </div>
                )}
                <img
                  src={item.src}
                  alt={imageAlts[item.src] || ''}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: 'auto', display: 'block', marginBottom: item.caption ? '10px' : '16px' }}
                />
                {item.caption && (
                  <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.6, marginBottom: '24px' }}>{item.caption}</p>
                )}
              </div>
            )
          })}

          {/* Project footer: previous, all work, next */}
          <nav className="modal-footer" aria-label="Projects">
            {hasPrev ? (
              <button type="button" className="modal-step" onClick={onPrev}>
                <span className="modal-step-label">Previous</span>
                <span className="modal-step-title">{prevProject?.title}</span>
              </button>
            ) : <span />}
            <button type="button" className="modal-all" onClick={onClose}>All work</button>
            {hasNext ? (
              <button type="button" className="modal-step modal-step-next" onClick={onNext}>
                <span className="modal-step-label">Next</span>
                <span className="modal-step-title">{nextProject?.title}</span>
              </button>
            ) : <span />}
          </nav>
        </div>
      </div>

      {/* Close button: a sibling of the modal on <body>, layered above the nav (700). */}
      <div
        className="modal-pill"
        style={{ position: 'fixed', top: '11px', right: '24px', zIndex: 800 }}
      >
        <button type="button" className="btn-circle" onClick={onClose} aria-label="Close project">
          <span aria-hidden="true">✕</span>
        </button>
      </div>
    </div>,
    document.body
  )
}

export default function HomeView({ initialSlug }) {
  const [selected, setSelected] = useState(null)
  const [closing, setClosing] = useState(false)
  const selectedRef = useRef(null)
  const closingRef = useRef(false)
  const openerRef = useRef(null)
  // True when the visitor arrived on /work/<slug> directly, so there is no
  // home-page history entry to go "back" to when they close the project.
  const landedDirectRef = useRef(false)

  const lockPage = () => {
    document.body.style.overflow = 'hidden'
    document.body.classList.add('modal-open')
  }
  const unlockPage = () => {
    document.body.style.overflow = ''
    document.body.classList.remove('modal-open')
  }

  const show = (project) => {
    selectedRef.current = project
    setSelected(project)
    document.title = projectTitle(project)
  }

  const closeModal = (fromPopstate = false) => {
    if (closingRef.current || !selectedRef.current) return
    closingRef.current = true
    setClosing(true)
    unlockPage()
    document.title = SITE_TITLE
    setTimeout(() => {
      setSelected(null)
      setClosing(false)
      selectedRef.current = null
      closingRef.current = false
      // Return keyboard focus to the card that opened the project.
      openerRef.current?.focus?.({ preventScroll: true })
      openerRef.current = null
    }, 200)
    if (fromPopstate) return
    if (landedDirectRef.current) {
      landedDirectRef.current = false
      history.replaceState(null, '', '/')
    } else {
      history.back()
    }
  }

  const openModal = (project) => {
    openerRef.current = document.activeElement
    show(project)
    lockPage()
    history.pushState({ modal: true }, '', projectPath(project))
  }

  const goTo = (project) => {
    show(project)
    history.replaceState(history.state, '', projectPath(project))
  }

  // Open the project when the page was loaded at /work/<slug>.
  useEffect(() => {
    if (!initialSlug) return
    const project = projects.find(p => p.slug === initialSlug)
    if (!project) return
    landedDirectRef.current = true
    show(project)
    lockPage()
  }, [initialSlug])

  useEffect(() => {
    const handlePop = () => {
      const match = window.location.pathname.match(/^\/work\/([^/]+)/)
      const project = match && projects.find(p => p.slug === match[1])
      if (project) {
        // Browser Forward back into a project.
        if (!selectedRef.current) lockPage()
        show(project)
      } else if (selectedRef.current) {
        closeModal(true)
      }
    }
    const handleNavHome = () => closeModal(false)
    window.addEventListener('popstate', handlePop)
    window.addEventListener('nav-home', handleNavHome)
    return () => {
      window.removeEventListener('popstate', handlePop)
      window.removeEventListener('nav-home', handleNavHome)
      unlockPage()
    }
  }, [])

  const idx = selected ? projects.findIndex(p => p.id === selected.id) : -1

  return (
    <main>
      <h1 style={{ padding: '72px 48px 0', fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 600, color: '#111', lineHeight: 1.25, letterSpacing: '-0.02em', maxWidth: '700px', textAlign: 'center', margin: '0 auto', textWrap: 'balance' }}>
        I'm Bentzi, an industrial design student at Lehigh University. Here's some of my work.
      </h1>
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} onOpen={openModal} eager={i === 0} />
      ))}

      {/* Experience outside industrial design */}
      <div className="card-image-wrapper home-also" style={{ width: '52%', margin: '8px auto 0', paddingTop: '32px', borderTop: '1px solid #EBEBEB' }}>
        <a href="/more/peninsula-bridge" className="home-also-card">
          <img src="/images/peninsula-bridge/cover.jpg" alt="" loading="lazy" decoding="async" className="home-also-thumb" />
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#666', fontWeight: 500 }}>Internship · UX Design</div>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#111', marginTop: '4px' }}>Peninsula Bridge</div>
            <div style={{ fontSize: '12px', color: '#555', marginTop: '4px', lineHeight: 1.5 }}>A student-readiness platform used by 900+ first-generation students</div>
            <div className="project-card-cta" style={{ fontSize: '12px', color: '#111', marginTop: '10px', fontWeight: 500 }}>View project <span aria-hidden="true">→</span></div>
          </div>
        </a>
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          closing={closing}
          onClose={() => closeModal(false)}
          hasPrev={idx > 0}
          hasNext={idx < projects.length - 1}
          onPrev={() => goTo(projects[idx - 1])}
          onNext={() => goTo(projects[idx + 1])}
          prevProject={idx > 0 ? projects[idx - 1] : null}
          nextProject={idx < projects.length - 1 ? projects[idx + 1] : null}
        />
      )}
    </main>
  )
}
