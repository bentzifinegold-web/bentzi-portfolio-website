import './globals.css'
import { Montserrat } from 'next/font/google'
import NavBar from './NavBar'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

export const metadata = {
  title: { default: 'Bentzi Finegold', template: '%s | Bentzi Finegold' },
  description: 'Industrial design portfolio, Lehigh University',
  openGraph: {
    title: 'Bentzi Finegold',
    description: 'Industrial design portfolio, Lehigh University',
    url: 'https://www.bentzifinegold.com',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className} style={{ backgroundColor: '#fff', color: '#111' }}>
        <NavBar />
        <div style={{ paddingTop: '50px', overflowX: 'hidden' }}>
          {children}
        </div>
        <footer className="site-footer">
          <img src="/images/logo-small.png" alt="" width="22" height="32" style={{ opacity: 0.6 }} />
          <nav className="site-footer-links" aria-label="Contact">
            <a href="mailto:bentzifinegold@gmail.com">bentzifinegold@gmail.com</a>
            <a href="/Bentzi-Finegold-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
            <a href="https://www.linkedin.com/in/bentzifinegold/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </nav>
        </footer>
      </body>
    </html>
  )
}
