'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

const offices = [
  {
    id: 'london',
    city: 'London',
    role: 'Global Headquarters',
    address: '14 Savile Row, Mayfair\nLondon W1S 3JN, England',
    phone: '+44 20 7946 0958',
    email: 'london@obsidianatelier.com',
  },
  {
    id: 'newyork',
    city: 'New York',
    role: 'Americas Office',
    address: '432 Park Avenue, Suite 5400\nNew York, NY 10022, USA',
    phone: '+1 212 555 0147',
    email: 'newyork@obsidianatelier.com',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    role: 'Middle East & Asia',
    address: 'DIFC Gate Building, Level 14\nDubai, UAE',
    phone: '+971 4 555 0198',
    email: 'dubai@obsidianatelier.com',
  },
]

const projectTypes = [
  'Private Residence',
  'Private Island',
  'Luxury Resort/Hotel',
  'Iconic Landmark',
  'Aviation Infrastructure',
  'Other',
]

const budgets = [
  '$5M – $25M',
  '$25M – $100M',
  '$100M – $500M',
  '$500M+',
  'Prefer not to say',
]

export default function ContactPage() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })
  const [formState, setFormState] = useState<FormState>('idle')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectType: '',
    budget: '',
    location: '',
    message: '',
    source: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.firstName.trim()) newErrors.firstName = 'Required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Required'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email required'
    if (!formData.projectType) newErrors.projectType = 'Required'
    if (!formData.message.trim()) newErrors.message = 'Required'
    return newErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setErrors({})
    setFormState('submitting')

    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1800))
    setFormState('success')
  }

  const update = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <div className="bg-obsidian min-h-screen" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div ref={headerRef} className="container-luxury pt-20 pb-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="flex items-center gap-4 mb-6">
          <div className="h-px w-6 bg-gold" />
          <span className="section-label">Get In Touch</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 0.95, color: 'var(--color-ivory)' }}
        >
          Begin Your<br /><em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Inquiry</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.75, color: 'var(--color-stone)', maxWidth: '420px', marginTop: '1.5rem', fontWeight: 300 }}
        >
          We accept a very limited number of new commissions each year. If you are considering a project of genuine ambition, we invite you to share your vision with us.
        </motion.p>
      </div>

      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="py-16"
                  style={{ border: '1px solid rgba(201,168,112,0.25)', background: 'rgba(201,168,112,0.03)', padding: '3rem' }}
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-6" style={{ border: '1px solid rgba(201,168,112,0.4)' }}>
                    <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                      <path d="M1 8l6 6L19 1" stroke="#C9A870" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, letterSpacing: '-0.02em', color: 'var(--color-ivory)', marginBottom: '1rem' }}>
                    Inquiry Received
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.75, color: 'rgba(168,168,168,0.7)', fontWeight: 300, marginBottom: '0.5rem' }}>
                    Thank you for reaching out. A member of our team will review your inquiry and respond within 48 hours.
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(107,107,107,0.8)', fontStyle: 'italic' }}>
                    We look forward to learning more about your vision.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  {/* Name row */}
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="First Name"
                      value={formData.firstName}
                      onChange={(v) => update('firstName', v)}
                      error={errors.firstName}
                      required
                    />
                    <FormField
                      label="Last Name"
                      value={formData.lastName}
                      onChange={(v) => update('lastName', v)}
                      error={errors.lastName}
                      required
                    />
                  </div>

                  {/* Contact row */}
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={(v) => update('email', v)}
                      error={errors.email}
                      required
                    />
                    <FormField
                      label="Phone (Optional)"
                      type="tel"
                      value={formData.phone}
                      onChange={(v) => update('phone', v)}
                    />
                  </div>

                  {/* Project type */}
                  <div>
                    <label style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: errors.projectType ? '#c85c5c' : 'var(--color-gold)', display: 'block', marginBottom: '8px' }}>
                      Project Type {errors.projectType && <span>— {errors.projectType}</span>}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => update('projectType', type)}
                          style={{
                            fontFamily: 'var(--font-accent)',
                            fontSize: '10px',
                            letterSpacing: '0.15em',
                            padding: '7px 12px',
                            border: '1px solid',
                            borderColor: formData.projectType === type ? 'rgba(201,168,112,0.7)' : 'rgba(255,255,255,0.08)',
                            color: formData.projectType === type ? 'var(--color-gold-light)' : 'var(--color-stone)',
                            background: formData.projectType === type ? 'rgba(201,168,112,0.08)' : 'transparent',
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--color-gold)', display: 'block', marginBottom: '8px' }}>
                      Approximate Budget
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => update('budget', b)}
                          style={{
                            fontFamily: 'var(--font-accent)',
                            fontSize: '10px',
                            letterSpacing: '0.12em',
                            padding: '7px 12px',
                            border: '1px solid',
                            borderColor: formData.budget === b ? 'rgba(201,168,112,0.7)' : 'rgba(255,255,255,0.08)',
                            color: formData.budget === b ? 'var(--color-gold-light)' : 'var(--color-stone)',
                            background: formData.budget === b ? 'rgba(201,168,112,0.08)' : 'transparent',
                            transition: 'all 0.3s ease',
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <FormField
                    label="Desired Project Location"
                    placeholder="City, Country"
                    value={formData.location}
                    onChange={(v) => update('location', v)}
                  />

                  {/* Message */}
                  <div>
                    <label style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: errors.message ? '#c85c5c' : 'var(--color-gold)', display: 'block', marginBottom: '8px' }}>
                      Tell Us About Your Vision {errors.message && <span>— {errors.message}</span>}
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => update('message', e.target.value)}
                      rows={5}
                      placeholder="Describe your project, aspirations, and the experience you wish to create..."
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.02)',
                        border: `1px solid ${errors.message ? 'rgba(200,92,92,0.4)' : 'rgba(255,255,255,0.08)'}`,
                        color: 'var(--color-ivory)',
                        fontFamily: 'var(--font-body)',
                        fontSize: '14px',
                        padding: '14px 16px',
                        outline: 'none',
                        resize: 'vertical',
                        lineHeight: 1.7,
                        fontWeight: 300,
                        transition: 'border-color 0.3s ease',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(201,168,112,0.4)' }}
                      onBlur={(e) => { e.target.style.borderColor = errors.message ? 'rgba(200,92,92,0.4)' : 'rgba(255,255,255,0.08)' }}
                    />
                  </div>

                  {/* How did you hear */}
                  <FormField
                    label="How Did You Hear About Us? (Optional)"
                    placeholder="Referral, publication, event..."
                    value={formData.source}
                    onChange={(v) => update('source', v)}
                  />

                  {/* Submit */}
                  <div className="flex items-center justify-between pt-2">
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(107,107,107,0.7)', maxWidth: '240px', lineHeight: 1.6 }}>
                      Your inquiry is completely confidential and handled with the utmost discretion.
                    </p>
                    <button
                      type="submit"
                      disabled={formState === 'submitting'}
                      className="btn-luxury btn-gold"
                      style={{ opacity: formState === 'submitting' ? 0.7 : 1 }}
                    >
                      {formState === 'submitting' ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                            <path d="M1 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {offices.map((office) => (
              <div key={office.id} id={office.id} className="group">
                <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '6px' }}>
                  {office.city}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(107,107,107,0.7)', marginBottom: '12px' }}>
                  {office.role}
                </div>
                <div className="h-px w-8 mb-4" style={{ background: 'rgba(201,168,112,0.2)' }} />
                <pre style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(168,168,168,0.6)', fontWeight: 300, lineHeight: 1.75, whiteSpace: 'pre-wrap', marginBottom: '10px' }}>
                  {office.address}
                </pre>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(168,168,168,0.5)', lineHeight: 1.8 }}>
                  <div>{office.phone}</div>
                  <div>{office.email}</div>
                </div>
              </div>
            ))}

            {/* Press */}
            <div id="press" className="pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '10px' }}>
                Press Enquiries
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.7, color: 'rgba(168,168,168,0.5)', fontWeight: 300 }}>
                For editorial, photography, and media requests, please contact our press team directly at:
              </p>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(168,168,168,0.6)', marginTop: '8px' }}>
                press@obsidianatelier.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormField({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
}: {
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  error?: string
  required?: boolean
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div>
      <label style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: error ? '#c85c5c' : 'var(--color-gold)', display: 'block', marginBottom: '8px' }}>
        {label}{required && ' *'} {error && <span>— {error}</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.02)',
          border: `1px solid ${error ? 'rgba(200,92,92,0.4)' : focused ? 'rgba(201,168,112,0.4)' : 'rgba(255,255,255,0.08)'}`,
          color: 'var(--color-ivory)',
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
          padding: '12px 16px',
          outline: 'none',
          transition: 'border-color 0.3s ease',
          fontWeight: 300,
          letterSpacing: '0.01em',
        }}
      />
    </div>
  )
}
