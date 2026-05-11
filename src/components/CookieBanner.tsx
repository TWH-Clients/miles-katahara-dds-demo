import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'twh-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY)
    if (!stored) {
      setVisible(true)
    }
  }, [])

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, 'all')
    setVisible(false)
    // Only fire GA if NOT the placeholder
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
      })
    }
  }

  function handleNecessary() {
    localStorage.setItem(CONSENT_KEY, 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t p-4 md:p-5"
      style={{
        backgroundColor: 'var(--color-surface-overlay)',
        borderColor: 'var(--color-border)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-3 md:flex-row md:items-center md:gap-6">
        <p className="flex-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          We use cookies to analyze site traffic and improve your experience.{' '}
          <Link to="/legal" className="underline" style={{ color: 'var(--color-accent)' }}>
            Privacy & Terms
          </Link>
        </p>
        <div className="flex gap-3">
          <button onClick={handleNecessary} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            Necessary only
          </button>
          <button onClick={handleAccept} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}
