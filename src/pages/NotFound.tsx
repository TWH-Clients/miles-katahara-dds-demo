import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Miles Katahara DDS</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

      <div
        className="flex min-h-screen flex-col items-center justify-center px-5 text-center"
        style={{ backgroundColor: 'var(--color-bg)' }}
      >
        <p
          className="mb-4 text-8xl font-light"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-border)' }}
        >
          404
        </p>
        <h1 className="mb-3 text-2xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}>
          Page not found
        </h1>
        <p className="mb-8 max-w-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </>
  )
}
