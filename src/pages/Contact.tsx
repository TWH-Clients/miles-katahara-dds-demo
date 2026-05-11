import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Phone, Mail, MapPin, Clock, AlertCircle } from 'lucide-react'
import site from '../content/site.json'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
  company_website: string
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  company_website: '',
}

const serviceOptions = [
  'Exam and Cleaning',
  'Filling',
  'Crown or Bridge',
  'Root Canal',
  'Teeth Whitening',
  'Extraction',
  'Other',
]

const serviceHints: Record<string, string> = {
  'Exam and Cleaning': 'Helpful to mention: when your last cleaning was, any specific concerns.',
  'Filling': 'Helpful to mention: which tooth, any pain or sensitivity.',
  'Crown or Bridge': 'Helpful to mention: which tooth, reason for the crown (damage, decay, cosmetic).',
  'Root Canal': 'Helpful to mention: which tooth, level of pain, how long the pain has lasted.',
  'Teeth Whitening': 'Helpful to mention: your timeline and whether you prefer in-office or take-home.',
  'Extraction': 'Helpful to mention: which tooth, whether a previous dentist recommended it.',
  'Other': 'Describe what you need and we will get back to you.',
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Honeypot check
    if (form.company_website) return

    // Simulated submission for demo
    setSubmitted(true)
    setError(false)
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Miles Katahara DDS, Kahului, Maui</title>
        <meta name="description" content="Call (808) 871-6611 or send a message. Located at 140 Hoohana St, Suite 204, Kahului, HI 96732." />
      </Helmet>

      {/* Emergency callout */}
      <section
        className="pt-28 md:pt-36"
        style={{ backgroundColor: 'var(--color-surface)' }}
      >
        <div className="mx-auto max-w-6xl px-5">
          <div
            className="mb-6 flex items-start gap-3 border p-4"
            style={{
              backgroundColor: 'var(--color-accent-subtle)',
              borderColor: 'var(--color-accent)',
              borderRadius: 'var(--radius-md)',
              opacity: 0.95,
            }}
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
            <p className="text-sm" style={{ color: 'var(--color-text)' }}>
              <strong>Dental emergency?</strong> Call (808) 871-6611 during office hours. If after hours, call Maui Memorial Medical Center at (808) 244-9056.
            </p>
          </div>
        </div>
      </section>

      {/* Header */}
      <section className="pb-12 md:pb-16" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="mx-auto max-w-6xl px-5">
          <p className="section-label">Contact</p>
          <h1 style={{ color: 'var(--color-text)' }}>Get in touch</h1>
          <p className="mt-4 max-w-2xl leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            Call us to schedule, or send a message below. Amy checks messages every morning and will get back to you the same business day.
          </p>
        </div>
      </section>

      {/* Form + sidebar */}
      <section style={{ padding: 'var(--space-section) 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div role="status" aria-live="polite">
              {submitted && (
                <div
                  className="mb-6 border p-4"
                  style={{
                    backgroundColor: 'var(--color-accent-subtle)',
                    borderColor: 'var(--color-accent)',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p className="text-sm font-medium" style={{ color: 'var(--color-accent)' }}>
                    Message received. Amy will get back to you within one business day.
                  </p>
                </div>
              )}
              {error && (
                <div
                  className="mb-6 border p-4"
                  style={{
                    backgroundColor: '#fef2f2',
                    borderColor: '#dc2626',
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <p className="text-sm font-medium" style={{ color: '#dc2626' }}>
                    Something went wrong. Please call us directly at (808) 871-6611.
                  </p>
                </div>
              )}
            </div>

            {!submitted && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Honeypot */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
                  <label htmlFor="company_website">Company Website</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    value={form.company_website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full border px-4 py-2.5 text-sm"
                      style={{
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full border px-4 py-2.5 text-sm"
                      style={{
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full border px-4 py-2.5 text-sm"
                      style={{
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-text)',
                      }}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                      Service needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full border px-4 py-2.5 text-sm"
                      style={{
                        borderColor: 'var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg)',
                        color: form.service ? 'var(--color-text)' : 'var(--color-text-muted)',
                      }}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {form.service && serviceHints[form.service] && (
                  <p className="text-xs" style={{ color: 'var(--color-accent)', marginTop: '-0.5rem' }}>
                    {serviceHints[form.service]}
                  </p>
                )}

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border px-4 py-2.5 text-sm"
                    style={{
                      borderColor: 'var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--color-bg)',
                      color: 'var(--color-text)',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button type="submit" className="btn-primary self-start">
                  Send message
                </button>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <div
              className="border p-6"
              style={{
                borderColor: 'var(--color-border-subtle)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              <h3 className="mb-4 text-lg" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
                Office details
              </h3>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Phone</p>
                    <a href="tel:+18088716611" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-text)' }}>
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Email</p>
                    <a href={`mailto:${site.email}`} className="text-sm font-medium hover:underline" style={{ color: 'var(--color-text)' }}>
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Address</p>
                    <p className="text-sm" style={{ color: 'var(--color-text)' }}>
                      {site.address.street}<br />
                      {site.address.city}, {site.address.state} {site.address.zip}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>Hours</p>
                    <p className="text-sm" style={{ color: 'var(--color-text)' }}>
                      Mon-Thu: 8am - 5pm<br />
                      Fri: 8am - 2pm<br />
                      Sat-Sun: Closed
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              Prefer to call? Amy answers the phone and can check your insurance coverage while you are on the line.
            </p>
          </div>
        </div>
      </section>

      {/* Map */}
      <section
        className="border-t"
        style={{ borderColor: 'var(--color-border-subtle)' }}
      >
        <div className="relative w-full" style={{ aspectRatio: '16/9', maxHeight: '400px' }}>
          <iframe
            title="Miles Katahara DDS office location"
            src={`https://maps.google.com/maps?q=${site.googleMapsQuery}&output=embed`}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  )
}
