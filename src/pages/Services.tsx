import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, ArrowRight, Clock } from 'lucide-react'
import services from '../content/services.json'

const categories = ['Preventive', 'Restorative', 'Cosmetic', 'Surgical'] as const

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Dental Services | Miles Katahara DDS, Kahului, Maui</title>
        <meta name="description" content="Exams, cleanings, fillings, crowns, root canals, whitening, and extractions. View service durations and details." />
      </Helmet>

      {/* Header */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <p className="section-label">Our Services</p>
          <h1 style={{ color: 'var(--color-text)' }}>What we do, and how long it takes</h1>
          <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Six services, each with a clear duration and process. You receive a written treatment plan with estimated costs before we schedule any work.
          </p>
        </div>
      </section>

      {/* Pricing callout */}
      <section
        className="border-y"
        style={{
          backgroundColor: 'var(--color-accent-subtle)',
          borderColor: 'var(--color-border-subtle)',
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-4">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--color-accent)', borderRadius: 'var(--radius-pill)' }}
          >
            $
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text)' }}>
            <strong>How pricing works:</strong> You receive a written treatment plan with estimated costs before anything is scheduled. We verify your insurance first. No work begins without your approval.
          </p>
        </div>
      </section>

      {/* Service categories */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-6xl px-5">
          {categories.map((cat) => {
            const catServices = services.filter((s) => s.category === cat)
            if (catServices.length === 0) return null
            return (
              <div key={cat} className="mb-16 last:mb-0">
                <h2 className="mb-6" style={{ color: 'var(--color-text)' }}>{cat}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {catServices.map((svc) => (
                    <div
                      key={svc.id}
                      id={svc.id}
                      className="card-hover border p-6"
                      style={{
                        borderColor: 'var(--color-border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--color-bg)',
                      }}
                    >
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <h3 className="text-xl" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>
                          {svc.name}
                        </h3>
                        <span
                          className="flex shrink-0 items-center gap-1 text-xs font-medium"
                          style={{ color: 'var(--color-accent)' }}
                        >
                          <Clock size={12} />
                          {svc.duration}
                        </span>
                      </div>
                      <p className="mb-3 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                        {svc.description}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)', opacity: 0.8 }}>
                        {svc.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section
        className="border-t"
        style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border-subtle)' }}
      >
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Questions about a service?</h2>
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Call us or send a message. Amy can check your insurance coverage for the specific service you need.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+18088716611" className="btn-primary">
              <Phone size={16} />
              (808) 871-6611
            </a>
            <Link to="/contact" className="btn-secondary">
              Send a message
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
