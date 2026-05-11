import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, ArrowRight, CheckCircle } from 'lucide-react'
import insurance from '../content/insurance.json'

const firstVisitSteps = [
  {
    step: '01',
    title: 'Call or message us',
    duration: '5 min',
    description: 'Amy answers the phone. She will ask about your insurance and any immediate concerns. She can verify your coverage before you come in.',
  },
  {
    step: '02',
    title: 'Arrive and check in',
    duration: '10 min',
    description: 'Fill out a short health history form. Bring your insurance card and photo ID. We start on time.',
  },
  {
    step: '03',
    title: 'X-rays and exam',
    duration: '30 min',
    description: 'Digital X-rays and a comprehensive exam with Dr. Katahara. He shows you every finding on screen and explains what each one means.',
  },
  {
    step: '04',
    title: 'Your treatment plan',
    duration: '15 min',
    description: 'You receive a written plan with estimated costs for each item. Nothing is scheduled without your approval. Take it home and think about it if you need to.',
  },
]

const whatToBring = [
  'Insurance card (front and back)',
  'Photo ID',
  'List of current medications',
  'Any recent dental X-rays (if available)',
  'Questions you want answered',
]

const faq = [
  {
    q: 'Do I need a referral?',
    a: 'No. You can schedule directly by calling (808) 871-6611. No referral needed for general dentistry.',
  },
  {
    q: 'How much will my first visit cost?',
    a: 'With HMSA, UHA, or HMAA, your preventive exam and X-rays are typically covered at 100%. Amy verifies your specific coverage before your visit so there are no surprises.',
  },
  {
    q: 'What if I have dental anxiety?',
    a: 'You are not alone. Dr. Katahara explains every step before he does it. You can raise a hand at any time to pause. Cleanings with Leilani are paced to your comfort.',
  },
  {
    q: 'Do you see children?',
    a: 'Yes. We recommend a first visit by age 3 or when all baby teeth have come in. Dr. Katahara explains things directly to kids in language they understand.',
  },
  {
    q: 'What if I have not been to a dentist in years?',
    a: 'That is fine. Many of our patients start this way. The first visit is a thorough assessment, not a lecture. We tell you what we find, what needs attention first, and what can wait.',
  },
]

export default function NewPatients() {
  return (
    <>
      <Helmet>
        <title>New Patients | Miles Katahara DDS, Kahului, Maui</title>
        <meta name="description" content="What to expect at your first visit. First-visit timeline, what to bring, insurance verification, and FAQ." />
      </Helmet>

      {/* Header */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <p className="section-label">New Patients</p>
          <h1 style={{ color: 'var(--color-text)' }}>Your first visit, step by step</h1>
          <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Your first appointment is about 60 minutes. Here is exactly what happens so there are no unknowns.
          </p>
        </div>
      </section>

      {/* First visit timeline */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-4xl px-5">
          <div className="flex flex-col gap-6">
            {firstVisitSteps.map((step) => (
              <div
                key={step.step}
                className="relative border-l-2 pl-8 pb-2"
                style={{ borderColor: 'var(--color-accent)' }}
              >
                <div
                  className="absolute -left-3 flex h-6 w-6 items-center justify-center text-xs font-bold text-white"
                  style={{
                    backgroundColor: 'var(--color-accent)',
                    borderRadius: 'var(--radius-pill)',
                  }}
                >
                  {step.step.replace(/^0/, '')}
                </div>
                <div className="flex items-baseline gap-3">
                  <h3 className="text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                    {step.title}
                  </h3>
                  <span className="text-xs font-medium" style={{ color: 'var(--color-accent)' }}>
                    {step.duration}
                  </span>
                </div>
                <p className="mt-2 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to bring */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="mb-6" style={{ color: 'var(--color-text)' }}>What to bring</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {whatToBring.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Insurance */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-6" style={{ color: 'var(--color-text)' }}>Insurance accepted</h2>
          <p className="mb-8 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Amy verifies your coverage before your first visit. She will call your insurance company and tell you exactly what is covered and what your estimated out-of-pocket will be.
          </p>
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

      {/* FAQ */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="mb-8" style={{ color: 'var(--color-text)' }}>Common questions</h2>
          <div className="flex flex-col gap-4">
            {faq.map((item) => (
              <details
                key={item.q}
                className="group border"
                style={{
                  borderColor: 'var(--color-border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                }}
              >
                <summary
                  className="flex cursor-pointer items-center justify-between p-5 text-left font-medium"
                  style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)' }}
                >
                  {item.q}
                  <span className="ml-4 text-lg transition-transform group-open:rotate-45" style={{ color: 'var(--color-accent)' }}>+</span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Ready to schedule?</h2>
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Call us or send a message. Amy picks up the phone and can verify your insurance while you are on the line.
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
