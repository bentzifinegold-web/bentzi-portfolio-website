'use client'

import { useState, useEffect, useRef } from 'react'

const projects = [
  {
    id: 2,
    title: 'Ascent',
    tagline: 'A hand stretcher for rock climbers',
    wordmarkHeaderHeight: '44px',
    year: '2025',
    subtitle: 'Climbing Hand Stretcher',
    description: 'Ascent is a hand stretcher designed for rock climbers: to warm up before a session, manage fatigue mid-climb, and recover after. Its lasercut chipboard lattice massages and stretches the hand to restore grip strength.',
    materials: ['Chipboard', 'Digital Manufacturing'],
    techniques: ['Digital Design', 'CNC Fabrication', 'Ergonomic Engineering'],
    images: ['/images/IMG_8330.jpg', '/images/ascent-packaging-back.jpg', '/images/ascent-sketches.png', '/images/ascent-refined-sketches.webp', '/images/ascent-hand-flat.jpg', '/images/ascent-hand-squeeze.jpg', '/images/ascent-lifestyle.jpg', '/images/ascent-context.jpg'],
    wordmark: '/images/ascent-wordmark.webp',
    wordmarkPillStyle: { maxHeight: '7px' },
    columns: [
      { label: 'The Brief', body: 'A fidget product with a secondary functional use, made entirely from laser-cut chipboard. We gravitated toward climbers immediately -- they spend a lot of time managing hand fatigue with nothing on the market to help.' },
      { label: 'The Problem', body: 'Climbers have no good way to stretch or decompress their hands mid-session. Most tools are too bulky to carry to the wall, and nothing designed for it existed.' },
      { label: 'The Outcome', body: 'A hand stretcher shaped like a climbing hold, designed to clip to a harness and use mid-belay. The 45-degree lattice flexes with the hand and resists lateral collapse.' },
    ],
    content: [
      { type: 'image', src: '/images/IMG_8330.jpg' },
      { type: 'text', label: 'The Brief', body: 'The brief was a fidget product with a secondary functional use, made entirely from laser-cut chipboard. My partner is a competitive climber and I enjoy it recreationally, and we kept coming back to the same observation: climbers spend a lot of time managing hand fatigue and stiffness, and nothing designed for the wall actually addresses it well.' },
      { type: 'text', label: 'The Form', body: 'The shape comes directly from a climbing hold. It is the most recognizable object in a climbing gym, and designing around it made the product immediately recognizable to its audience. Rock holds also have bolt holes for mounting to the wall, and we saw those as an opportunity to clip a carabiner through, so a climber could attach Ascent to their harness or bag and use it mid-belay or at the top of a route without having to come down.' },
      { type: 'image', src: '/images/ascent-sketches.png' },
      { type: 'text', label: 'Ergonomics', body: 'A big part of the sketch phase was mapping how the hand actually moves: how it compresses, where it stretches, which directions feel natural versus forced. The lattice geometry needed to flex with the hand, not against it. We studied the range of motion in a grip and used that to drive the ridge spacing and the depth of the compression zones.' },
      { type: 'image', src: '/images/ascent-refined-sketches.webp' },
      { type: 'text', label: 'Structural Problem', body: 'The first version used a lattice with purely up/down directionality. It worked in compression but collapsed sideways under any lateral load. We went back and resliced the lattice at 45 degrees. The diagonal geometry resists side-to-side movement while preserving the flex that makes it useful as a stretcher.' },
      { type: 'text', label: 'Sizing and Color', body: 'We tested sizing across a range of people and found that most preferred a larger form than we had initially prototyped. The final version went bigger. Orange was chosen for outdoor visibility (drop it on a crag and you can still find it) and because it gives the product a clear identity. Ideally the material would be rubber for grip and feel, but chipboard was the brief constraint.' },
      { type: 'image', src: '/images/ascent-hand-flat.jpg' },
      { type: 'image', src: '/images/ascent-hand-squeeze.jpg' },
      { type: 'image', src: '/images/ascent-lifestyle.jpg' },
      { type: 'image', src: '/images/ascent-packaging-back.jpg' },
      { type: 'image', src: '/images/ascent-context.jpg' },
    ],
  },
  {
    id: 4,
    title: 'Hitch',
    tagline: 'A zipper pull aid for limited hand mobility',
    wordmarkHeaderHeight: '68px',
    wordmarkHeaderOffset: '-33px',
    year: '2026',
    subtitle: 'Zipper Pull Aid',
    description: 'Hitch is a 3D-printed zipper pull extension for people with limited hand mobility. It clips onto any existing zipper tab and provides a large, easy-to-grip handle, restoring independence with everyday clothing.',
    materials: ['PLA', '3D Printing'],
    techniques: ['Assistive Design', 'Rapid Prototyping', 'Digital Manufacturing'],
    wordmark: '/images/hitch/00-wordmark.png',
    wordmarkStyle: { marginLeft: '-25px', width: 'calc(100% + 25px)' },
    columns: [
      { label: 'The Brief', body: 'Design an assistive product for people with limited hand mobility. The dominant solution on the market -- EasyZip -- required tools to attach, was hard to grip, and came in five sizes just to fit different zippers.' },
      { label: 'The Problem', body: 'People with arthritis or limited dexterity struggle with standard zipper tabs. Existing aids were either too fiddly to put on or too visually awkward to want to wear every day.' },
      { label: 'The Outcome', body: 'A clip-on zipper pull that fits any tab without tools and provides a large, easy-to-grip handle. The final form leaned into the zipper\'s identity rather than hiding it.' },
    ],
    wordmarkPillStyle: { maxHeight: '15px' },
    images: [
      '/images/hitch/03-product-front.webp',
      '/images/hitch/02-in-use-hand.webp',
      '/images/hitch/05-flat-lay-colors.webp',
      '/images/hitch/01-context-jacket.webp',
      '/images/hitch/04-product-angle.webp',
    ],
    content: [
      { type: 'image', src: '/images/hitch/03-product-front.webp' },
      { type: 'text', label: 'The Problem', body: 'EasyZip, the dominant 3D-printed zipper pull aid, required a zip tie to attach, had a finger loop too small for most fingers, and needed five different sizes to fit different zipper tabs. The core problem was unsolved: people with limited dexterity still needed to fumble with hardware just to put on a jacket.' },
      { type: 'image', src: '/images/hitch/easyzip-problem.jpg' },
      { type: 'image', src: '/images/hitch/sketch-01-mechanisms.jpg' },
      { type: 'text', label: 'First Direction', body: 'The first approach was a clip-on mechanism that would snap onto any zipper tab without tools. Early sketches explored C-clamp and spring-loaded geometries. In testing, none held reliably across different tab thicknesses, and the clip geometry that worked for one zipper failed on another. A carabiner-style gate solved the attachment problem, but the form was purely functional with no thought given to what it would feel like to wear all day.' },
      { type: 'image', src: '/images/hitch/testing-prototype-early.jpg' },
      { type: 'text', label: 'The Reframe', body: 'The key question shifted: someone with limited dexterity wears this on their clothing every day. So what would you actually want on your jacket? That led to the giant zipper concept: leaning into the object\'s identity rather than hiding it. If it has to be there, make it something worth having.' },
      { type: 'image', src: '/images/hitch/sketch-02-concept.jpg' },
      { type: 'text', label: 'Testing and Refinement', body: 'Tested across a range of users: grandparents with arthritis, parents, siblings, and classmates. All found it significantly easier than a standard zipper tab. Feedback pointed to the flat, angular form feeling unfinished. The final version introduced rounded edges and filleted surfaces throughout. Significant iteration also went into the clip spring: PLA deforms permanently after repeated flexing, so the geometry had to be tuned to maintain spring force across 30 to 40 uses without fatigue.' },
      { type: 'image', src: '/images/hitch/testing-flat-prototype.jpg' },
      { type: 'image', src: '/images/hitch/testing-mom.jpg' },
      { type: 'text', label: 'Critique', body: 'Presenting Hitch at the final class critique.' },
      { type: 'image', src: '/images/hitch/crit.jpg' },
      { type: 'image', src: '/images/hitch/02-in-use-hand.webp' },
      { type: 'image', src: '/images/hitch/05-flat-lay-colors.webp' },
      { type: 'image', src: '/images/hitch/01-context-jacket.webp' },
      { type: 'image', src: '/images/hitch/04-product-angle.webp' },
    ],
  },
  {
    id: 3,
    title: 'Slipstream',
    tagline: 'A desk clock drawn from a 1940 Graham Model 108',
    wordmarkHeaderHeight: '64px',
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
    columns: [
      { label: 'The Brief', body: 'Choose a car from a collection of 200+ classic American vehicles and use it as inspiration for any product. I photographed and 3D scanned the 1940 Graham Model 108 Sharknose and landed on a desk clock as a product that felt true to the period.' },
      { label: 'The Car', body: 'The Graham\'s sharknose grille and forward-swept hood give it a sense of motion even standing still. Every control is physical and immediate: that mechanical directness drove the design direction.' },
      { label: 'The Design', body: 'Two vertical sliders replace the traditional clock face: one for hours, one for minutes. The form commits to the Graham\'s forward rake, and louver detailing along the side references the original hood vents.' },
    ],
    content: [
      { type: 'image', src: '/images/slipstream/01-hero-front-three-quarter.jpg' },
      { type: 'text', label: 'The Brief', body: 'Our Product Design class visited the NB Center in Allentown, a collection of over 200 classic American cars from roughly the 1920s through the 1940s. The brief was to choose a car that was compelling in some way, photograph and 3D scan it, and use it as the basis for any product of our choosing.' },
      { type: 'image-pair', images: ['/images/slipstream/nb-center-side.jpg', '/images/slipstream/nb-center-grille.jpg', '/images/slipstream/nb-center-headlight.jpg'] },
      { type: 'text', label: 'The Car', body: 'The Graham Model 108 was an easy choice. Its sharknose grille, the way the hood sweeps forward and the whole car seems to lean into motion even standing still, felt like something worth spending time with. I started thinking about a lamp but landed on a clock, which felt more true to the period and more interesting as a design problem.' },
      { type: 'image', src: '/images/slipstream/09-research-spread-11x17.webp' },
      { type: 'text', label: 'Form', body: 'The defining quality of the Graham is its forward momentum. Early iterations did not capture it well and ended up feeling like they were tipping backward. The final form commits to that forward rake more fully, pulling the silhouette in the direction the car always seemed to be going. The louver detailing along the side references the hood vents on the original.' },
      { type: 'text', label: 'Earlier Iteration', body: 'The first version did not lean forward enough. Compared to the final, it feels like it is tipping back rather than pushing forward.' },
      { type: 'image', src: '/images/slipstream/05-studio-pair-white.jpg' },
      { type: 'image', src: '/images/slipstream/sketches-composite.png' },
      { type: 'text', label: 'The Clock Face', body: 'Rather than a traditional dial, the face uses two vertical sliders: one for hours, one for minutes. Each counts up and snaps back to the bottom when it reaches the top. The idea came from the manual controls and physical dials of the era. Everything in a 1940 car was mechanical and direct, and the timekeeping mechanism reflects that.' },
      { type: 'image', src: '/images/slipstream/07-louver-detail-crop.jpg' },
      { type: 'image', src: '/images/slipstream/02-desk-scene-top-down.webp' },
      { type: 'image', src: '/images/slipstream/sketches-new.jpg' },
    ],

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
        <div className="card-image-wrapper" style={{ width: '45%', marginTop: '16px' }}>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#111', letterSpacing: '-0.01em' }}>{project.title}</div>
          <div style={{ fontSize: '12px', color: '#777', letterSpacing: '0.02em', marginTop: '4px' }}>{project.year} · {project.subtitle}</div>
          {project.tagline && <div style={{ fontSize: '12px', color: '#555', marginTop: '4px', lineHeight: 1.5 }}>{project.tagline}</div>}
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

function ProjectModal({ project, closing, onClose, onPrev, onNext, hasPrev, hasNext, nextProject }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [project])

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
        justifyContent: 'flex-start',
        paddingTop: '50px',
        paddingLeft: '48px',
        paddingRight: '48px',
        paddingBottom: '48px',
      }}
      onClick={onClose}
    >
      {/* Close button */}
      <div
        className="modal-pill"
        style={{
          position: 'fixed',
          top: '11px',
          right: '24px',
          zIndex: 800,
        }}
        onClick={e => e.stopPropagation()}
      >
        <CircleButton onClick={onClose}>✕</CircleButton>
      </div>

      {/* Scrollable images */}
      <div
        ref={scrollRef}
        className="hide-scrollbar modal-scroll"
        style={{ maxWidth: '680px', width: '100%', overflowY: 'auto', maxHeight: 'calc(100vh - 98px)', paddingTop: '32px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Project intro header */}
        <div style={{ marginBottom: '40px', paddingTop: '8px', paddingBottom: '32px', borderBottom: '1px solid #D8D8D8' }}>
          {project.wordmark ? (
            <img src={project.wordmark} alt={project.title} style={{ height: project.wordmarkHeaderHeight || '44px', width: 'auto', display: 'block', marginBottom: '20px', marginLeft: project.wordmarkHeaderOffset || '0px' }} />
          ) : (
            <div style={{ fontSize: '20px', fontWeight: 600, color: '#111', marginBottom: '16px' }}>{project.title}</div>
          )}
          <p style={{ fontSize: 'clamp(17px, 2.4vw, 22px)', fontWeight: 500, color: '#111', lineHeight: 1.5, marginBottom: '28px' }}>
            {project.description}
          </p>
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {project.materials?.length > 0 && (
              <div>
                <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', fontWeight: 500, marginBottom: '6px' }}>Materials</div>
                <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.materials.join(', ')}</div>
              </div>
            )}
            {project.techniques?.length > 0 && (
              <div>
                <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', fontWeight: 500, marginBottom: '6px' }}>Methods</div>
                <div style={{ fontSize: '15px', color: '#444', lineHeight: 1.6 }}>{project.techniques.join(', ')}</div>
              </div>
            )}
            <div>
              <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', fontWeight: 500, marginBottom: '6px' }}>Year</div>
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

        {(project.content || project.images.map(src => ({ type: 'image', src }))).filter(item => {
          if (item.type !== 'text' || !item.label || !project.columns?.length) return true
          return !project.columns.some(col => col.label === item.label)
        }).map((item, i) => {
          if (item.type === 'image-pair') {
            return (
              <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                {item.images.map((src, j) => (
                  <img key={j} src={src} alt="" style={{ flex: 1, width: 0, height: 'auto', display: 'block', objectFit: 'cover' }} />
                ))}
              </div>
            )
          }
          if (item.type === 'text') {
            return (
              <div key={i} style={{ margin: '40px 0 32px', paddingLeft: '20px', borderLeft: '1px solid #C8C8C8' }}>
                {item.label && (
                  <div style={{ fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', fontWeight: 500, marginBottom: '10px' }}>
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
                alt={`${project.title} ${i + 1}`}
                style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '16px' }}
              />
            </div>
          )
        })}

        {/* Next project footer */}
        {hasNext && (
          <div
            onClick={onNext}
            style={{ marginTop: '64px', paddingTop: '32px', borderTop: '1px solid #D8D8D8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', paddingBottom: '8px' }}
          >
            <div>
              <div style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', fontWeight: 500, marginBottom: '6px' }}>Next</div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>{nextProject?.title}</div>
            </div>
            <span className="chevron-right" style={{ width: '10px', height: '10px', borderRightWidth: '2px', borderTopWidth: '2px', marginRight: '4px' }} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Home() {
  const [selected, setSelected] = useState(null)
  const [closing, setClosing] = useState(false)
  const selectedRef = useRef(null)
  const closingRef = useRef(false)

  const closeModal = (fromPopstate = false) => {
    if (closingRef.current || !selectedRef.current) return
    closingRef.current = true
    setClosing(true)
    document.body.style.overflow = ''
    document.body.classList.remove('modal-open')
    setTimeout(() => {
      setSelected(null)
      setClosing(false)
      selectedRef.current = null
      closingRef.current = false
    }, 200)
    if (!fromPopstate) history.back()
  }

  const openModal = (project) => {
    selectedRef.current = project
    setSelected(project)
    document.body.style.overflow = 'hidden'
    document.body.classList.add('modal-open')
    history.pushState({ modal: true }, '')
  }

  useEffect(() => {
    const handlePop = () => { if (selectedRef.current) closeModal(true) }
    const handleNavHome = () => closeModal(false)
    window.addEventListener('popstate', handlePop)
    window.addEventListener('nav-home', handleNavHome)
    return () => {
      window.removeEventListener('popstate', handlePop)
      window.removeEventListener('nav-home', handleNavHome)
    }
  }, [])

  const idx = selected ? projects.findIndex(p => p.id === selected.id) : -1

  return (
    <main>
      <div style={{ padding: '72px 48px 0', fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 600, color: '#111', lineHeight: 1.25, letterSpacing: '-0.02em', maxWidth: '700px', textAlign: 'center', margin: '0 auto' }}>
        I'm Bentzi, an industrial design student at Lehigh University. Here's some of my work.
      </div>
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} onClick={() => openModal(p)} />
      ))}

      {/* Other Work */}
      <div style={{ padding: '0 48px 80px' }}>
        <div style={{ borderTop: '1px solid #E0E0E0', paddingTop: '48px', marginTop: '16px' }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#999', fontWeight: 500, marginBottom: '32px' }}>Other</div>
          <div className="other-work-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
            <a href="/photography" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: '6px', marginBottom: '12px' }}>
                <img src="/images/DJI_0207.JPG" alt="Photography" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#111' }}>Photography</div>
              <div style={{ fontSize: '13px', color: '#888', marginTop: '3px' }}>Drone & travel</div>
            </a>
          </div>
        </div>
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          closing={closing}
          onClose={closeModal}
          hasPrev={idx > 0}
          hasNext={idx < projects.length - 1}
          onPrev={() => setSelected(projects[idx - 1])}
          onNext={() => setSelected(projects[idx + 1])}
          nextProject={idx < projects.length - 1 ? projects[idx + 1] : null}
        />
      )}
    </main>
  )
}
