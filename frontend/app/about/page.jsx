'use client'

import { useEffect, useState } from 'react'

export default function AboutPage() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  if (isMobile) {
    return (
      <main style={{ minHeight: 'calc(100vh - 50px)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '40px 24px 32px', fontSize: '15px', lineHeight: '1.85', color: '#333' }}>
          <p style={{ marginBottom: '20px' }}>
            I'm Bentzi, an Industrial Design student at Lehigh University.
          </p>
          <p style={{ marginBottom: '20px' }}>
            I've always enjoyed making things, whether that's working through an idea on paper, building
            something in the shop, or figuring it out in CAD. I like the process of taking something from
            an idea to something real, and I'm still learning something new with every project.
          </p>
          <p>
            Outside of design, I spend my time making music, listening to audiobooks, and sailing whenever
            I get the chance.
          </p>
        </div>
        <img
          src="/images/bentzi-headshot.jpg"
          alt="Bentzi Finegold"
          style={{
            width: '100%',
            height: '90vw',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        />
      </main>
    )
  }

  return (
    <main className="about-layout" style={{ height: 'calc(100vh - 50px)', display: 'flex', overflow: 'hidden' }}>
      <div className="about-text" style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 48px',
      }}>
        <div style={{ maxWidth: '360px', fontSize: '15px', lineHeight: '1.85', color: '#333' }}>
          <p style={{ marginBottom: '20px' }}>
            I'm Bentzi, an Industrial Design student at Lehigh University.
          </p>
          <p style={{ marginBottom: '20px' }}>
            I've always enjoyed making things, whether that's working through an idea on paper, building
            something in the shop, or figuring it out in CAD. I like the process of taking something from
            an idea to something real, and I'm still learning something new with every project.
          </p>
          <p>
            Outside of design, I spend my time making music, listening to audiobooks, and sailing whenever
            I get the chance.
          </p>
        </div>
      </div>

      <div className="about-photo" style={{ flex: 1, position: 'relative' }}>
        <img
          src="/images/bentzi-headshot.jpg"
          alt="Bentzi Finegold"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block',
          }}
        />
      </div>
    </main>
  )
}
