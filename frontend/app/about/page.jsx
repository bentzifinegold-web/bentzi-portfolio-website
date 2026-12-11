'use client'

export default function AboutPage() {
  return (
    <main>
      <div className="about-layout">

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
            <p style={{ marginBottom: '20px' }}>
              I think best with my hands. I move from sketches to rough physical prototypes quickly,
              because I learn more from a bad model in my hand than a perfect one on screen.
            </p>
            <p>
              Outside of design, I spend my time making music, reading, and sailing whenever
              I get the chance.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a href="mailto:bentzifinegold@gmail.com" style={{ fontSize: '14px', color: '#111', textDecoration: 'none', opacity: 0.7, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.7'}>
                bentzifinegold@gmail.com
              </a>
              <a href="/Bentzi-Finegold-Resume.pdf" target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '14px', color: '#111', textDecoration: 'none', opacity: 0.7, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.7'}>
                Resume <svg viewBox="0 0 10 10" style={{ display: 'inline-block', width: '0.6em', height: '0.6em', marginLeft: '0.1em', verticalAlign: 'middle' }}><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/bentzifinegold/" target="_blank" rel="noopener noreferrer"
                style={{ fontSize: '14px', color: '#111', textDecoration: 'none', opacity: 0.7, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.7'}>
                LinkedIn <svg viewBox="0 0 10 10" style={{ display: 'inline-block', width: '0.6em', height: '0.6em', marginLeft: '0.1em', verticalAlign: 'middle' }}><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="about-photo">
          <img
            className="about-photo-img"
            src="/images/bentzi-headshot.jpg"
            alt="Bentzi Finegold"
          />
        </div>

      </div>
    </main>
  )
}
