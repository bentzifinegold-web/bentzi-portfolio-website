import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Bentzi Finegold portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  // next/og can't read WOFF2 fonts or WebP images, so use TTF and PNG.
  const [font400, font500, logoData] = await Promise.all([
    fetch('https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Ew-.ttf').then(res => res.arrayBuffer()),
    fetch('https://fonts.gstatic.com/s/montserrat/v31/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtZ6Ew-.ttf').then(res => res.arrayBuffer()),
    fetch(new URL('../public/images/logo.png', import.meta.url)).then(res => res.arrayBuffer()),
  ])

  const logoSrc = `data:image/png;base64,${Buffer.from(logoData).toString('base64')}`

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
        <img src={logoSrc} width={83} height={120} style={{ marginBottom: 32, opacity: 0.8 }} />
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
      fonts: [
        { name: 'Montserrat', data: font400, weight: 400 },
        { name: 'Montserrat', data: font500, weight: 500 },
      ],
    }
  )
}
