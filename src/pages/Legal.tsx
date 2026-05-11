import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Privacy & Terms | Miles Katahara DDS</title>
        <meta name="description" content="Privacy policy and terms of use for Miles Katahara DDS website." />
      </Helmet>

      <div className="pt-12" style={{ backgroundColor: 'var(--color-bg)' }}>
        <div className="mx-auto max-w-3xl px-5 py-16">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:underline"
            style={{ color: 'var(--color-accent)' }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>

          <h1 className="mb-8" style={{ color: 'var(--color-text)' }}>Privacy & Terms</h1>

          <div className="flex flex-col gap-10" style={{ color: 'var(--color-text-muted)' }}>
            <section>
              <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Privacy Policy</h2>
              <p className="mb-3 leading-relaxed">
                Miles Katahara DDS collects information you provide through our contact form, including your name, email address, phone number, and message content. This information is used solely to respond to your inquiry and schedule appointments.
              </p>
              <p className="mb-3 leading-relaxed">
                We use Google Analytics with Consent Mode v2 to understand how visitors use our website. Analytics data is collected only when you consent via our cookie banner. No personally identifiable information is shared with analytics providers.
              </p>
              <p className="mb-3 leading-relaxed">
                We do not sell, share, or distribute your personal information to third parties. Form submissions are stored securely and accessed only by office staff.
              </p>
              <p className="leading-relaxed">
                To request deletion of your data or ask questions about our privacy practices, call (808) 871-6611 or email info@mileskatahara.com.
              </p>
            </section>

            <section>
              <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Terms of Use</h2>
              <p className="mb-3 leading-relaxed">
                The content on this website is provided for general informational purposes. It does not constitute dental advice, diagnosis, or treatment. Always consult with Dr. Katahara or your dental professional regarding specific dental concerns.
              </p>
              <p className="mb-3 leading-relaxed">
                Insurance coverage information is provided as a general guide. Actual coverage depends on your specific plan. Amy verifies your individual coverage before your visit.
              </p>
              <p className="leading-relaxed">
                This website and its content are the property of Miles Katahara DDS. Unauthorized reproduction is prohibited.
              </p>
            </section>

            <section>
              <h2 className="mb-4" style={{ color: 'var(--color-text)' }}>Cookies</h2>
              <p className="leading-relaxed">
                This site uses cookies for analytics (Google Analytics 4) and to remember your cookie preferences. You can manage your cookie preferences using the banner that appears on your first visit. Necessary cookies (cookie preference storage) are always active. Analytics cookies require your consent.
              </p>
            </section>
          </div>

          <div className="mt-12 border-t pt-6" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Last updated: May 2026
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
