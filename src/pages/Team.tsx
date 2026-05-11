import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, ArrowRight } from 'lucide-react'
import team from '../content/team.json'

export default function Team() {
  return (
    <>
      <Helmet>
        <title>Our Team | Miles Katahara DDS, Kahului, Maui</title>
        <meta name="description" content="Meet Dr. Miles Katahara, Leilani Reyes (RDH), and Amy Nakamura. A small team that stays small on purpose." />
      </Helmet>

      {/* Header */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <p className="section-label">Our Team</p>
          <h1 style={{ color: 'var(--color-text)' }}>Three people. Every visit.</h1>
          <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            You see the same faces every time you come in. No rotating staff, no strangers. Dr. Katahara, Leilani, and Amy have worked together for over a decade.
          </p>
        </div>
      </section>

      {/* Team members */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-16">
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`grid gap-8 md:grid-cols-2 md:items-center md:gap-12 ${
                  i % 2 === 1 ? 'md:direction-rtl' : ''
                }`}
                style={i % 2 === 1 ? { direction: 'rtl' } : undefined}
              >
                <div
                  className="overflow-hidden"
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    direction: 'ltr',
                  }}
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    width={600}
                    height={500}
                    loading="lazy"
                    className="h-auto w-full object-cover"
                    style={{ aspectRatio: '6/5' }}
                  />
                </div>
                <div style={{ direction: 'ltr' }}>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                    {member.title}
                  </p>
                  <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>{member.name}</h2>
                  <p className="mb-4 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                    {member.bio}
                  </p>
                  {member.credentials.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {member.credentials.map((cred) => (
                        <li
                          key={cred}
                          className="border px-3 py-1 text-xs font-medium"
                          style={{
                            borderColor: 'var(--color-border)',
                            color: 'var(--color-text-muted)',
                            borderRadius: 'var(--radius-pill)',
                          }}
                        >
                          {cred}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="border-t"
        style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border-subtle)' }}
      >
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Want to meet us in person?</h2>
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Schedule a new patient exam. Your first visit is 60 minutes so we can be thorough and answer every question.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+18088716611" className="btn-primary">
              <Phone size={16} />
              (808) 871-6611
            </a>
            <Link to="/new-patients" className="btn-secondary">
              New patient info
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
