import './globals.css'
import { Montserrat } from 'next/font/google'
import NavBar from './NavBar'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

export const metadata = {
  title: 'Bentzi Finegold — Industrial Design',
  description: 'Industrial design portfolio — Lehigh University',
  openGraph: {
    title: 'Bentzi Finegold — Industrial Design',
    description: 'Industrial design portfolio — Lehigh University',
    url: 'https://www.bentzifinegold.com',
    images: [{ url: '/images/slipstream/01-hero-front-three-quarter.jpg', width: 1200, height: 630 }],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className} style={{ backgroundColor: '#fff', color: '#111' }}>
        <NavBar />
        <div style={{ paddingTop: '50px' }}>
          {children}
        </div>
      </body>
    </html>
  )
}
