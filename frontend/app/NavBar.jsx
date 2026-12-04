'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

export default function NavBar() {
  const router = useRouter()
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
      justifyContent: 'space-between',
      padding: '0 24px',
    }}>
      <nav style={{ display: 'flex', gap: '4px' }}>
        <Link href="/about" className="btn-pill boom-link">Me</Link>
        <Link href="/contact" className="btn-pill boom-link">Contact</Link>
      </nav>

      <Link href="/" className="btn-pill name-split" onClick={(e) => { if (pathname === '/') { e.preventDefault(); window.dispatchEvent(new Event('nav-home')) } }} style={{
        fontWeight: 500,
        textTransform: 'uppercase',
        fontSize: '11px',
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        letterSpacing: '0.08em',
        gap: '0.5em',
        display: 'flex',
        alignItems: 'center',
      }}>
        <img src="/images/logo.webp" alt="" style={{ height: '26px', width: 'auto', display: 'block', mixBlendMode: 'multiply' }} />
        <span className="name-first">Bentzi</span>
        <span className="name-last">Finegold</span>
      </Link>

      <nav style={{ display: 'flex', gap: '4px' }}>
        <Link href="/photography" className="btn-pill boom-link">Photography</Link>
      </nav>
    </header>
  )
}
