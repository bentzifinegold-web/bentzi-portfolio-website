import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main style={{ minHeight: 'calc(100vh - 50px - 160px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', padding: '80px 24px' }}>
      <Link href="/" aria-label="Back to the work">
        <img src="/images/logo-small.png" alt="" width="33" height="48" />
      </Link>
      <h1 style={{ fontSize: 'clamp(120px, 22vw, 260px)', fontWeight: 600, lineHeight: 1, letterSpacing: '-0.04em', color: '#E4E4E2' }}>
        404
      </h1>
    </main>
  )
}
