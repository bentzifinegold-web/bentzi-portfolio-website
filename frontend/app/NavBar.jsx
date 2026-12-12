'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavBar() {
  const pathname = usePathname()
  // Project pages (/work/<slug>) are the home page with a project open.
  const onHome = pathname === '/' || pathname.startsWith('/work/')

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
        aria-label="Bentzi Finegold, home"
        onClick={(e) => { if (onHome) { e.preventDefault(); window.dispatchEvent(new Event('nav-home')) } }}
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
        <img src="/images/logo-small.png" alt="" width="18" height="26" style={{ display: 'block', flexShrink: 0 }} />
        <span className="nav-name-text">Bentzi Finegold</span>
      </Link>

      <nav className="site-nav" style={{ display: 'flex', gap: '2px' }}>
        <Link href="/" className="btn-pill boom-link" aria-current={onHome ? 'page' : undefined} onClick={(e) => { if (onHome) { e.preventDefault(); window.dispatchEvent(new Event('nav-home')) } }}>Industrial Design</Link>
        <Link href="/more" className="btn-pill boom-link" aria-current={pathname.startsWith('/more') || pathname === '/photography' ? 'page' : undefined}>More</Link>
        <Link href="/about" className="btn-pill boom-link" aria-current={pathname === '/about' ? 'page' : undefined}>Me</Link>
      </nav>
    </header>
  )
}
