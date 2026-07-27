import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Youtube, Linkedin, Rss } from 'lucide-react'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const NEWSLETTER_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const footerColumns = [
  {
    title: 'Forecastr AI®',
    links: [],
  },
  {
    title: 'Capabilities',
    links: ['Generative AI', 'Data Engineering', 'Predictive Analytics', 'Vision Analytics'],
  },
]

const resourcesColumn = {
  title: 'Resources',
  links: ['Blogs', 'Case Studies', 'Newsroom'],
}

const companyColumn = {
  title: 'Company',
  links: ['About'],
}

const careerColumn = {
  title: 'Career',
  links: ['Life At Chistats'],
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email) {
      setStatus({ state: 'error', message: 'Please enter your email.' })
      return
    }
    if (!agreed) {
      setStatus({ state: 'error', message: 'Please agree to receive communications.' })
      return
    }
    if (!SERVICE_ID || !NEWSLETTER_TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({ state: 'error', message: 'EmailJS is not configured yet.' })
      return
    }

    setStatus({ state: 'loading', message: '' })

    try {
      await emailjs.send(
        SERVICE_ID,
        NEWSLETTER_TEMPLATE_ID,
        { subscriber_email: email },
        { publicKey: PUBLIC_KEY }
      )
      setStatus({ state: 'success', message: 'Subscribed! Thank you.' })
      setEmail('')
      setAgreed(false)
    } catch (err) {
      console.error(err)
      setStatus({ state: 'error', message: 'Something went wrong. Please try again.' })
    }
  }

  return (
    <footer className="bg-footerNavy text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <div className="flex items-baseline gap-1 text-2xl font-bold">
              <span>Chi</span>
              <span className="text-orange-400">Stats</span>
            </div>
            <p className="-mt-1 text-xs text-white/60">A Data Science Company</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              We are a data science company helping clients leverage data to
              accelerate and augment business value.
            </p>
            <div className="mt-5 flex items-center gap-4 text-white/80">
              <a href="#" aria-label="X" className="hover:text-white">
                <XIcon className="h-4 w-4" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:text-white">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:text-white">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="RSS" className="hover:text-white">
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Forecastr AI / Capabilities */}
          <div>
            <h4 className="text-sm font-semibold">Forecastr AI®</h4>
            <h4 className="mt-6 text-sm font-semibold">Capabilities</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {footerColumns[1].links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources / Company */}
          <div>
            <h4 className="text-sm font-semibold">{resourcesColumn.title}</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {resourcesColumn.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-sm font-semibold">{companyColumn.title}</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {companyColumn.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Career / Contact */}
          <div>
            <h4 className="text-sm font-semibold">{careerColumn.title}</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {careerColumn.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-sm font-semibold">
              <a href="#" className="hover:text-white">
                Contact Us
              </a>
            </h4>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h4 className="text-sm font-semibold">Newsletter</h4>
            <form onSubmit={handleSubmit} noValidate className="mt-4">
              <label className="mb-1 block text-xs text-white/70">
                Email<span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-white/30 bg-transparent pb-2 text-sm text-white outline-none placeholder:text-white/40 focus:border-white"
                placeholder=""
              />

              <label className="mt-4 flex items-start gap-2 text-[11px] leading-snug text-white/60">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-white/40 bg-transparent"
                />
                I agree to receive other communications from Chistats. You may
                unsubscribe from these communications at any time. Please
                review our Privacy Statement.
              </label>

              {status.message && (
                <p
                  className={`mt-3 text-xs ${
                    status.state === 'error' ? 'text-red-400' : 'text-green-400'
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="mt-4 w-full rounded-md bg-btnOrange px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-btnOrangeHover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status.state === 'loading' ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/60 sm:flex-row lg:px-8">
          <p>©2024 – ChiStats- A Data Science Company</p>
          <p className="flex items-center gap-2">
            Global Presence:
            <span className="flex items-center gap-1">🇮🇳 INDIA</span>
            <span className="flex items-center gap-1">🇺🇸 USA</span>
          </p>
          <p className="space-x-1">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-white">
              Terms of Use
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}
