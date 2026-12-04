import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Bentzi Finegold -- Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const [font, logoData] = await Promise.all([
    fetch('https://fonts.gstatic.com/s/montserrat/v26/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Hw5aXo.woff2').then(res => res.arrayBuffer()),
    fetch('https://www.bentzifinegold.com/images/logo.webp').then(res => res.arrayBuffer()),
  ])

  const logoSrc = `data:image/webp;base64,${Buffer.from(logoData).toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
          gap: 0,
        }}
      >
        <img src={logoSrc} style={{ height: 120, width: 'auto', marginBottom: 32, opacity: 0.8 }} />
        <div
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: 64,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#111111',
          }}
        >
          Bentzi Finegold
        </div>
        <div
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#999999',
            marginTop: 14,
          }}
        >
          Industrial Design
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Montserrat', data: font, weight: 500 }],
    }
  )
}
