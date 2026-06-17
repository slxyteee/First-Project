'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-obsidian relative overflow-hidden"
      style={{ paddingTop: 'var(--nav-height)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201, 168, 112, 0.04) 0%, transparent 80%)`,
        }}
      />

      {/* Giant 404 */}
      <div
        className="absolute select-none pointer-events-none"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(150px, 25vw, 350px)',
          fontWeight: 400,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(242, 237, 228, 0.04)',
          lineHeight: 1,
          letterSpacing: '-0.05em',
          userSelect: 'none',
        }}
      >
        404
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative text-center px-6"
      >
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-8 bg-gold" />
          <span className="section-label">Page Not Found</span>
          <div className="h-px w-8 bg-gold" />
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 4rem)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            color: 'var(--color-ivory)',
            marginBottom: '1rem',
            lineHeight: 1,
          }}
        >
          This page does not<br />
          <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>exist.</em>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            lineHeight: 1.75,
            color: 'rgba(168, 168, 168, 0.6)',
            maxWidth: '320px',
            margin: '0 auto 2.5rem',
            fontWeight: 300,
          }}
        >
          The page you are looking for may have been moved or is no longer available.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-luxury btn-outline-gold">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M13 5H1M6 1L1 5l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
            <span>Return Home</span>
          </Link>
          <Link href="/contact" className="btn-luxury btn-gold">
            <span>Get in Touch</span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
