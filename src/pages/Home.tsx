import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, ArrowRight, Clock, Star, Users } from 'lucide-react'
import insurance from '../content/insurance.json'
import testimonials from '../content/testimonials.json'

const stats = [
  { value: '21', label: 'Years on Maui', icon: Clock },
  { value: '4,300+', label: 'Patients served', icon: Users },
  { value: '4.9', label: 'Google rating', icon: Star },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Miles Katahara DDS | Family Dentist in Kahului, Maui</title>
        <meta name="description" content="Dr. Miles Katahara provides comprehensive family dental care in Kahului, Maui. Accepting HMSA, UHA, and HMAA. Call (808) 871-6611." />
      </Helmet>

      {/* Hero */}
      <section
        className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16">
          <div>
            <p className="section-label">Family Dentist, Kahului</p>
            <h1 className="mb-6" style={{ color: 'var(--color-text)' }}>
              We take HMSA, UHA, and HMAA. You get a thorough exam and a written plan.
            </h1>
            <p
              className="mb-8 max-w-lg text-base leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Dr. Miles Katahara has served Maui families since 2003. No surprises, no pressure. You receive a complete treatment plan with estimated costs before anything is scheduled.
            </p>
            <div className="flex flex-wrap gap-3">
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
          <div className="relative">
            <div
              className="overflow-hidden"
              style={{ borderRadius: 'var(--radius-lg)' }}
            >
              <img
                src="https://images.unsplash.com/photo-Bg81yWKZlMg?auto=format&fit=crop&w=800&q=80"
                alt="Dentist talking to patient in a modern dental office"
                width={800}
                height={600}
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full object-cover"
                style={{ aspectRatio: '4/3' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section
        className="border-y"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border-subtle)',
        }}
      >
        <div className="mx-auto grid max-w-4xl grid-cols-3" style={{ columnGap: 0 }}>
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-4 py-6 text-center md:py-8">
              <stat.icon size={18} style={{ color: 'var(--color-accent)' }} className="mb-1" />
              <p className="text-2xl font-light md:text-3xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                {stat.value}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About strip */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16">
          <div
            className="overflow-hidden"
            style={{ borderRadius: 'var(--radius-lg)' }}
          >
            <img
              src="https://images.unsplash.com/photo-Fdku_oMrDvk?auto=format&fit=crop&w=700&q=80"
              alt="A dental room with a desk and chairs"
              width={700}
              height={500}
              loading="lazy"
              className="h-auto w-full object-cover"
              style={{ aspectRatio: '7/5' }}
            />
          </div>
          <div>
            <p className="section-label">About the Practice</p>
            <h2 className="mb-5" style={{ color: 'var(--color-text)' }}>
              A small practice that stays small on purpose
            </h2>
            <p className="mb-4 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Three people run this office: Dr. Katahara, Leilani (hygienist, 12 years), and Amy (front desk, 15 years). You see the same faces every visit. They remember your name and your chart.
            </p>
            <p className="mb-6 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Small means no assembly-line cleanings. Your exam is thorough. Your questions are answered with the X-ray on screen, not from behind a clipboard. Treatment plans come with estimated costs, written, the same day.
            </p>
            <Link to="/team" className="btn-secondary">
              Meet the team
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section
        style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)' }}
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 text-center">
            <p className="section-label">What We Do</p>
            <h2 style={{ color: 'var(--color-text)' }}>Six services, done well</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: 'Exams and Cleanings', duration: '45-60 min', cat: 'Preventive' },
              { name: 'Tooth-Colored Fillings', duration: '30-45 min', cat: 'Restorative' },
              { name: 'Crowns and Bridges', duration: '2 visits', cat: 'Restorative' },
              { name: 'Root Canal Therapy', duration: '60-90 min', cat: 'Restorative' },
              { name: 'Teeth Whitening', duration: '60 min', cat: 'Cosmetic' },
              { name: 'Extractions', duration: '30-60 min', cat: 'Surgical' },
            ].map((svc) => (
              <Link
                key={svc.name}
                to={`/services#${svc.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                className="card-hover block border p-6"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <p className="mb-1 text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                  {svc.cat}
                </p>
                <p className="mb-2 text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                  {svc.name}
                </p>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{svc.duration}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/services" className="btn-secondary">
              View all services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Insurance strip */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 text-center">
            <p className="section-label">Insurance</p>
            <h2 style={{ color: 'var(--color-text)' }}>We take your plan</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Amy verifies your coverage before your first visit so you know what to expect. No surprises at checkout.
            </p>
          </div>
          <div
            className="grid grid-cols-1 gap-0 divide-y border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            style={{
              borderColor: 'var(--color-border)',
              /* divide colors handled by Tailwind */
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
            }}
          >
            {insurance.map((ins) => (
              <div key={ins.name} className="p-6">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-base font-medium" style={{ color: 'var(--color-text)' }}>{ins.name}</p>
                  <span className="badge-network shrink-0">{ins.status}</span>
                </div>
                <p className="mt-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>{ins.fullName}</p>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{ins.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)' }}
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-10 text-center">
            <p className="section-label">From Our Patients</p>
            <h2 style={{ color: 'var(--color-text)' }}>Real visits, real words</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="border p-6"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: 'var(--color-border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <p className="mb-4 text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  "{t.quote}"
                </p>
                <div className="border-t pt-3" style={{ borderColor: 'var(--color-border-subtle)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>{t.author}</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {t.detail} | {t.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>
            Ready for your next visit?
          </h2>
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Call to schedule or send us a message. Amy can check your insurance coverage over the phone before you come in.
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
