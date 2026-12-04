import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Bentzi Finegold -- Portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const font = await fetch(
    'https://fonts.gstatic.com/s/montserrat/v26/JTUHjIg1_i6t8kCHKm4532VJOt5-QNFgpCtr6Hw5aXo.woff2'
  ).then(res => res.arrayBuffer())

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
        }}
      >
        <div
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: 72,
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
            fontSize: 24,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#999999',
            marginTop: 16,
          }}
        >
          Portfolio
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Montserrat', data: font, weight: 500 }],
    }
  )
}
