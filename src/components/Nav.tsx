import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Phone, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Our Team', path: '/team' },
  { label: 'New Patients', path: '/new-patients' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      aria-label="Site header"
      className="fixed top-0 left-0 right-0 z-50 transition-all"
      style={{
        backgroundColor: scrolled ? 'var(--color-surface-overlay)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--color-border-subtle)' : '1px solid transparent',
      }}
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          to="/"
          className="text-lg font-medium tracking-tight"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
        >
          Miles Katahara <span style={{ color: 'var(--color-accent)' }}>DDS</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium transition-colors"
              style={{
                fontFamily: 'var(--font-body)',
                color: location.pathname === link.path ? 'var(--color-accent)' : 'var(--color-text-muted)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+18088716611"
            className="btn-primary"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.8125rem' }}
          >
            <Phone size={14} />
            (808) 871-6611
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          style={{ color: 'var(--color-text)' }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="border-t px-5 pb-6 pt-4 md:hidden"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border-subtle)',
          }}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-base font-medium"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: location.pathname === link.path ? 'var(--color-accent)' : 'var(--color-text)',
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+18088716611"
              className="btn-primary mt-2 justify-center"
            >
              <Phone size={16} />
              Call (808) 871-6611
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
