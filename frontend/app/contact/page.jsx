'use client'

const linkStyle = {
  display: 'block',
  fontSize: 'clamp(1.4rem, 4.5vw, 5rem)',
  fontWeight: 700,
  color: '#111',
  textDecoration: 'none',
  letterSpacing: '-0.03em',
  lineHeight: 1,
  transition: 'opacity 0.2s',
  wordBreak: 'break-all',
}

export default function ContactPage() {
  return (
    <main style={{ minHeight: 'calc(100vh - 50px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '48px 32px', textAlign: 'center' }}>

      <div style={{ marginBottom: '40px' }}>
        <a
          href="mailto:bentzifinegold@gmail.com"
          style={linkStyle}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.4'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          bentzifinegold@gmail.com
        </a>
      </div>

      <div style={{ marginTop: '32px' }}>
        <a
          href="https://www.linkedin.com/in/bentzi-finegold-9004481b1/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.4'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          LinkedIn <svg viewBox="0 0 10 10" style={{ display: 'inline-block', width: '0.6em', height: '0.6em', marginLeft: '0.1em', verticalAlign: 'middle' }}><path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
        </a>
      </div>

    </main>
  )
}
