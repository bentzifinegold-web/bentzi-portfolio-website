'use client'

import Link from 'next/link'

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '48px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#111', marginBottom: '12px' }}>{title}</h2>
      {children}
    </div>
  )
}

function Screenshot({ src, alt, span = false }) {
  return (
    <div style={{
      gridColumn: span ? '1 / -1' : undefined,
      borderRadius: '8px',
      overflow: 'hidden',
      backgroundColor: '#F5F5F5',
      border: '1px solid #E8E8E8',
    }}>
      <img src={src} alt={alt} style={{ width: '100%', display: 'block' }} />
    </div>
  )
}

export default function PeninsulaBridgePage() {
  return (
    <main className="more-page" style={{ padding: '48px 48px 80px', maxWidth: '1100px', margin: '0 auto' }}>
      <Link
        href="/more"
        style={{ display: 'inline-block', marginBottom: '36px', fontSize: '14px', color: '#555', textDecoration: 'none', opacity: 0.9 }}
        onMouseEnter={e => e.currentTarget.style.opacity = '1'}
        onMouseLeave={e => e.currentTarget.style.opacity = '0.9'}
      >
        ← Other Work
      </Link>

      <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111', marginBottom: '8px' }}>Peninsula Bridge</h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '40px' }}>Web platform design &nbsp;·&nbsp; Fall 2026</p>

      {/* 3-column brief */}
      <div className="modal-columns" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', marginBottom: '48px', paddingBottom: '48px', borderBottom: '1px solid #E8E8E8' }}>
        {[
          {
            label: 'The Brief',
            body: 'Peninsula Bridge, a California nonprofit supporting first-generation college students, needed a web platform for staff and teachers to track 900+ students. No system existed.',
          },
          {
            label: 'My Role',
            body: 'Digital product design intern, focused on aesthetics and interaction design alongside fellow intern Weizi, with weekly check-ins with supervisor Kristen Reese.',
          },
          {
            label: 'What I Learned',
            body: 'Design around the real user, and take initiative without waiting for all the answers. When direction was unclear, I brought ideas to Kristen instead of waiting, and she was receptive.',
          },
        ].map(({ label, body }) => (
          <div key={label}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>{label}</div>
            <p style={{ fontSize: '14px', color: '#111', lineHeight: 1.6, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>

      {/* Hero */}
      <div style={{ marginBottom: '48px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E8E8E8' }}>
        <img src="/images/peninsula-bridge/01-sign-in.png" alt="Peninsula Bridge sign-in page" style={{ width: '100%', display: 'block' }} />
      </div>

      <Section title="The Problem">
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
          Teachers at Peninsula Bridge had no way to track more than 900 students across different grade levels and years. Kristen came to us with the idea of a teacher-only tracking tool. Weizi and I saw an opportunity to go further.
        </p>
      </Section>

      <Section title="Expanding the Scope">
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, marginBottom: '12px' }}>
          The people the progress matters most to, students and parents, were not in the original system. We expanded the platform to include student and parent interfaces alongside the teacher and admin views. This turned a record-keeping tool into something families can actually use.
        </p>
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: '0 0 24px' }}>
          I also pushed for a Spanish option. Kristen confirmed that a large majority of parents speak only Spanish. Student and parent screens are English by default with Spanish as an option. Staff and admin screens are English only due to time constraints.
        </p>
        <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Screenshot src="/images/peninsula-bridge/06-teacher-dashboard.png" alt="Teacher dashboard" />
          <Screenshot src="/images/peninsula-bridge/14-student-progress.png" alt="Student progress view" />
          <Screenshot src="/images/peninsula-bridge/13-ai-guides-spanish.png" alt="AI guides in Spanish, parent view" />
          <Screenshot src="/images/peninsula-bridge/02-admin-dashboard.png" alt="Admin dashboard" />
        </div>
      </Section>

      <Section title="The Roster Decision">
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: '0 0 24px' }}>
          We first planned to carry class rosters over from year to year, but Kristen told us classes change every year. I designed and built a different model: one directory of all students, with teachers creating their own classes each year and adding students themselves. There are fewer errors, and a student can be moved at any point in the year.
        </p>
        <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Screenshot src="/images/peninsula-bridge/09-my-classes.png" alt="My Classes: teachers create classes each year" />
          <Screenshot src="/images/peninsula-bridge/08-teacher-caseload.png" alt="Teacher caseload view" />
        </div>
      </Section>

      <Section title="Visual Design">
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
          The visual design builds on Peninsula Bridge's existing brand. I carried their colors and typography into the platform and adapted them for a data-heavy interface, so staff could move between the app and the rest of the organization's materials without it feeling like a different tool.
        </p>
      </Section>

      <Section title="More Screens">
        <div className="chess-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Screenshot src="/images/peninsula-bridge/15-student-benchmarks.png" alt="Student benchmark ratings" />
          <Screenshot src="/images/peninsula-bridge/16-student-goal-quest.png" alt="Student Goal Quest" />
          <Screenshot src="/images/peninsula-bridge/05-admin-caseload.png" alt="Admin caseload: all students across the program" />
          <Screenshot src="/images/peninsula-bridge/07-cohort-reports.png" alt="Cohort reports with CSV and PDF export" />
        </div>
      </Section>

      <Section title="Outcome">
        <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, margin: 0 }}>
          The platform launched. Before this, Peninsula Bridge had no way to track student readiness for college. Now staff and teachers follow the progress of 900+ first-generation students in one place, year over year, with student and parent access built in from the start.
        </p>
      </Section>

    </main>
  )
}
