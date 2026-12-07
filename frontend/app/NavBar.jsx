'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavBar() {
  const pathname = usePathname()

  return (
    <header style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 700,
      backgroundColor: 'rgba(255,255,255,0.96)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid #EBEBEB',
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: '8px',
    }}>
      <Link
        href="/"
        onClick={(e) => { if (pathname === '/') { e.preventDefault(); window.dispatchEvent(new Event('nav-home')) } }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          color: '#111',
          fontWeight: 500,
          fontSize: '11px',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          padding: '0 8px',
          marginRight: '8px',
        }}
      >
        <img src="/images/logo.png" alt="" style={{ height: '26px', width: 'auto', display: 'block' }} />
        <span className="nav-name-text">Bentzi Finegold</span>
      </Link>

      <nav style={{ display: 'flex', gap: '2px' }}>
        <Link href="/" className="btn-pill boom-link" onClick={(e) => { if (pathname === '/') { e.preventDefault(); window.dispatchEvent(new Event('nav-home')) } }}>Work</Link>
        <Link href="/about" className="btn-pill boom-link">Me</Link>
        <Link href="/photography" className="btn-pill boom-link nav-photography-link">Photography</Link>
        <Link href="/contact" className="btn-pill boom-link">Contact</Link>
      </nav>
    </header>
  )
}
