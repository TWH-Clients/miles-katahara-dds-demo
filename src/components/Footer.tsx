import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import site from '../content/site.json'

const pageLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Our Team', path: '/team' },
  { label: 'New Patients', path: '/new-patients' },
  { label: 'Contact', path: '/contact' },
]

const serviceLinks = [
  { label: 'Exams and Cleanings', path: '/services#exams-cleanings' },
  { label: 'Tooth-Colored Fillings', path: '/services#fillings' },
  { label: 'Crowns and Bridges', path: '/services#crowns-bridges' },
  { label: 'Root Canal Therapy', path: '/services#root-canals' },
  { label: 'Teeth Whitening', path: '/services#teeth-whitening' },
  { label: 'Extractions', path: '/services#extractions' },
]

const legalLinks = [
  { label: 'Privacy & Terms', path: '/legal' },
]

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <p
              className="mb-4 text-xl font-medium"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
            >
              Miles Katahara <span style={{ color: 'var(--color-accent)' }}>DDS</span>
            </p>
            <p
              className="mb-6 text-sm leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Family dental care in Kahului, Maui. Honest exams, clear treatment plans, fair pricing.
            </p>
            <p
              className="text-xs"
              style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}
            >
              Thorough exams. Clear plans. Fair pricing.
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="section-label mb-4" style={{ marginBottom: '1rem' }}>Pages</p>
            <ul className="flex flex-col gap-2.5">
              {pageLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="section-label mb-4" style={{ marginBottom: '1rem' }}>Services</p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="section-label mb-4" style={{ marginBottom: '1rem' }}>Contact</p>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <a
                  href="tel:+18088716611"
                  className="text-sm hover:underline"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm hover:underline"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {site.address.street}<br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={14} className="mt-0.5 shrink-0" style={{ color: 'var(--color-accent)' }} />
                <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  Mon-Thu 8am-5pm<br />
                  Fri 8am-2pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 border-t pt-6 text-center text-xs"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}
        >
          &copy; {new Date().getFullYear()} Miles Katahara DDS. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
