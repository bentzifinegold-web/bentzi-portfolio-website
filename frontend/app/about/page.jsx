export default function AboutPage() {
  return (
    <main>
      <div style={{ display: 'flex', height: 'calc(100vh - 50px)', overflow: 'hidden' }} className="about-layout">

        <div className="about-text" style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 48px',
        }}>
          <div style={{ maxWidth: '360px', fontSize: '15px', lineHeight: '1.85', color: '#333' }}>
            <p style={{ marginBottom: '20px' }}>
              I'm Bentzi, an Industrial Design student at Lehigh University.
            </p>
            <p style={{ marginBottom: '20px' }}>
              I've always enjoyed making things, whether that's working through an idea on paper, building
              something in the shop, or figuring it out in CAD. I like the process of taking something from
              an idea to something real, and I'm still learning something new with every project.
            </p>
            <p>
              Outside of design, I spend my time making music, listening to audiobooks, and sailing whenever
              I get the chance.
            </p>
          </div>
        </div>

        <div className="about-photo" style={{ flex: 1, position: 'relative' }}>
          <img
            className="about-photo-img"
            src="/images/bentzi-headshot.jpg"
            alt="Bentzi Finegold"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
            }}
          />
        </div>

      </div>
    </main>
  )
}
