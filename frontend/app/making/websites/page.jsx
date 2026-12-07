'use client'

import Link from 'next/link'

const placeholderStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '13px',
  color: '#AAA',
  backgroundColor: '#F5F5F5',
  borderRadius: '8px',
}

function ImageSlot({ label, aspect = '16/9' }) {
  return (
    <div style={{ aspectRatio: aspect, borderRadius: '8px', overflow: 'hidden', backgroundColor: '#F5F5F5' }}>
      <div style={placeholderStyle}>{label}</div>
    </div>
  )
}

export default function WebsitesPage() {
  return (
    <main style={{ padding: '48px 48px 80px', maxWidth: '1100px' }}>
      <Link
        href="/making"
        style={{ display: 'inline-block', marginBottom: '36px', fontSize: '14px', color: '#555', textDecoration: 'none', opacity: 0.9 }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}
      >
        ← More
      </Link>

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Peninsula Bridge</h1>
      <p style={{ fontSize: '14px', color: '#888', marginBottom: '40px' }}>Web platform design &nbsp;·&nbsp; Fall 2026</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #E8E8E8' }}>
        {[
          {
            label: 'The Brief',
            body: 'Peninsula Bridge, a California nonprofit supporting first-generation college students, needed a web platform for staff and teachers to track 900+ students. No system existed.',
          },
          {
            label: 'My Role',
            body: 'Digital product design intern. Focused on aesthetics and interaction design alongside fellow intern Weizi, with weekly check-ins with supervisor Kristen Reese.',
          },
          {
            label: 'What I Learned',
            body: 'My first designs were scrapped for being too complex. It changed how I work: I now start with the user and ease of use as the main lens, not what looks good to me.',
          },
        ].map(({ label, body }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{label}</div>
            <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.6, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px 64px' }}>

        <div style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>The Problem</h2>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            Teachers at Peninsula Bridge had no way to track more than 900 students across different grade levels and years. Kristen came to us with the idea of a teacher-only tracking tool. Weizi and I saw an opportunity to go further.
          </p>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>Expanding the Scope</h2>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            The people the progress matters most to, students and parents, were not in the original system. We expanded the platform to include student and parent interfaces alongside the teacher and admin views. This turned a record-keeping tool into something families can actually use.
          </p>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: '12px 0 0' }}>
            I also pushed for a Spanish option. Kristen confirmed that a large majority of parents speak only Spanish. Student and parent screens are English by default with Spanish as an option. Staff and admin screens are English only due to time constraints.
          </p>
        </div>

        <div>
          <ImageSlot label="Teacher view" />
        </div>
        <div>
          <ImageSlot label="Student view" />
        </div>
        <div>
          <ImageSlot label="Parent view (English)" />
        </div>
        <div>
          <ImageSlot label="Parent view (Spanish)" />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>The Roster Decision</h2>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            Our first idea was to carry class rosters over each year. Kristen told us classes change every year. We redesigned around teachers: a directory of all students, and each year teachers create new classes and add students manually. This reduces errors and means students can be moved at any point. I argued for this approach.
          </p>
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>The Setback</h2>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            My first website designs were scrapped because they were too complicated and not intuitive enough. I had been designing for what looked good to me instead of what made sense to the person using it. After that, I started every task by asking who is using this and what do they need first.
          </p>
        </div>

        <div>
          <ImageSlot label="Scrapped design" />
        </div>
        <div>
          <ImageSlot label="Revised design" />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>Outcome</h2>
          <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
            The platform launched. Peninsula Bridge now has a system for teachers to track students year over year, with student and parent access built in from the start.
          </p>
        </div>

      </div>
    </main>
  )
}
