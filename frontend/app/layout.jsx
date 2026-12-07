import './globals.css'
import { Montserrat } from 'next/font/google'
import NavBar from './NavBar'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

export const metadata = {
  title: 'Bentzi Finegold',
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
        <footer style={{ display: 'flex', justifyContent: 'center', padding: '48px 0 40px' }}>
          <img src="/images/logo.png" alt="" style={{ height: '32px', width: 'auto', opacity: 0.6 }} />
        </footer>
      </body>
    </html>
  )
}
