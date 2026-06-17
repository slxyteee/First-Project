'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

export default function ContactCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ minHeight: 'clamp(400px, 60vh, 700px)' }}
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={{ scale: bgScale }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 80% at 50% 50%, rgba(30, 20, 10, 0.95) 0%, rgba(8, 8, 8, 0.98) 100%)
            `,
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(242,237,228,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(242,237,228,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Gold orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201, 168, 112, 0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative container-luxury flex flex-col items-center justify-center text-center py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="section-label mb-6"
        >
          Begin Your Journey
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 7vw, 7rem)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 0.95,
            color: 'var(--color-ivory)',
            marginBottom: '1.5rem',
            maxWidth: '900px',
          }}
        >
          Your Vision.<br />
          <em
            style={{
              background: 'linear-gradient(135deg, #9A7A4A 0%, #C9A870 30%, #E2C997 55%, #C9A870 80%, #9A7A4A 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 5s linear infinite',
            }}
          >
            Our Obsession.
          </em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)',
            lineHeight: 1.75,
            color: 'rgba(168, 168, 168, 0.7)',
            fontWeight: 300,
            maxWidth: '440px',
            marginBottom: '2.5rem',
          }}
        >
          Every great project begins with a conversation. We invite you to share your vision
          with our principal architects.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/contact" className="btn-luxury btn-gold" data-cursor="hover">
            <span>Begin Inquiry</span>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M1 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </Link>

          <Link href="/projects" className="btn-luxury btn-outline-gold" data-cursor="hover">
            <span>View Portfolio</span>
          </Link>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}
        >
          {[
            { label: 'London', value: '+44 20 7946 0958' },
            { label: 'New York', value: '+1 212 555 0147' },
            { label: 'Dubai', value: '+971 4 555 0198' },
          ].map((contact) => (
            <div key={contact.label} className="text-center">
              <div
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '4px',
                }}
              >
                {contact.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'rgba(168, 168, 168, 0.6)',
                  letterSpacing: '0.03em',
                }}
              >
                {contact.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
