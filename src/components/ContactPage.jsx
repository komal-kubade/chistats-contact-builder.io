import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { getBuilderContent } from '../builder.js'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const CONTACT_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// Defaults match the original design exactly — these are used until/unless
// a "contact-hero" entry is published in Builder.io.
const defaultHero = {
  heading: 'Contact Us',
  subtext:
    'Build a proactive compliance strategy with smarter workflows, stronger controls, and continuous audit readiness.',
  buttonLabel: 'Read more',
  backgroundColor: '#4B39EF',
}

const initialState = {
  firstName: '',
  lastName: '',
  jobTitle: '',
  companyName: '',
  businessEmail: '',
  countryCode: '+91',
  mobileNumber: '',
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialState)
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [hero, setHero] = useState(defaultHero)

  useEffect(() => {
    let isMounted = true
    getBuilderContent('contact-hero').then((data) => {
      if (isMounted && data) {
        setHero({ ...defaultHero, ...data })
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.businessEmail) {
      setStatus({ state: 'error', message: 'Please fill in the required fields.' })
      return
    }

    if (!SERVICE_ID || !CONTACT_TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        state: 'error',
        message: 'EmailJS is not configured yet. Add your keys to the .env file.',
      })
      return
    }

    setStatus({ state: 'loading', message: '' })

    try {
      await emailjs.send(
        SERVICE_ID,
        CONTACT_TEMPLATE_ID,
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          job_title: formData.jobTitle,
          company_name: formData.companyName,
          business_email: formData.businessEmail,
          mobile_number: `${formData.countryCode} ${formData.mobileNumber}`,
        },
        { publicKey: PUBLIC_KEY }
      )

      setStatus({ state: 'success', message: 'Thanks! We will get back to you shortly.' })
      setFormData(initialState)
    } catch (err) {
      console.error(err)
      setStatus({ state: 'error', message: 'Something went wrong. Please try again.' })
    }
  }

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: hero.backgroundColor }}
    >
      {/* Diagonal stripe pattern background, matching reference */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, #ffffff 0px, #ffffff 2px, transparent 2px, transparent 90px)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24 lg:px-8">
        {/* Left column */}
        <div className="text-white">
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            {hero.heading}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/90 sm:text-lg">
            {hero.subtext}
          </p>
        </div>

        {/* Right column - form card */}
        <div className="relative rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fe06ea3dfce1c4bd0b2bbf337f019f892%2Fad5a22d6357c49838cded7d997819a6f"
            alt=""
            aria-hidden="true"
            className="absolute right-5 top-5 h-8 w-8 sm:right-7 sm:top-7"
          />
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                label="First Name"
                required
                name="firstName"
                placeholder="Enter your First Name"
                value={formData.firstName}
                onChange={handleChange}
              />
              <Field
                label="Last Name"
                required
                name="lastName"
                placeholder="Enter your Last Name"
                value={formData.lastName}
                onChange={handleChange}
              />
              <Field
                label="Job Title"
                required
                name="jobTitle"
                placeholder="Enter your First Name"
                value={formData.jobTitle}
                onChange={handleChange}
              />
              <Field
                label="Company Name"
                required
                name="companyName"
                placeholder="Enter your Last Name"
                value={formData.companyName}
                onChange={handleChange}
              />
              <Field
                label="Business Email"
                required
                type="email"
                name="businessEmail"
                placeholder="Enter your First Name"
                value={formData.businessEmail}
                onChange={handleChange}
              />

              {/* Mobile number with country code select */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Mobile Number<span className="text-red-500">*</span>
                </label>
                <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-brandPurple">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="border-r border-gray-300 bg-gray-50 px-2 text-sm text-gray-600 outline-none"
                  >
                    <option value="+91">(00)</option>
                    <option value="+1">(+1)</option>
                    <option value="+44">(+44)</option>
                  </select>
                  <input
                    type="tel"
                    name="mobileNumber"
                    placeholder="000 00 00 00"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none"
                  />
                </div>
              </div>
            </div>

            {status.message && (
              <p
                className={`mt-4 text-sm ${
                  status.state === 'error' ? 'text-red-600' : 'text-green-600'
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={status.state === 'loading'}
              className="mt-8 rounded-lg bg-brandPurpleLight px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-brandPurple disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status.state === 'loading' ? 'Sending...' : hero.buttonLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, required, type = 'text', name, placeholder, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-800">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-brandPurple"
      />
    </div>
  )
}
