'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.97])

  const springY1 = useSpring(y1, { stiffness: 80, damping: 20 })
  const springScale = useSpring(scale, { stiffness: 80, damping: 20 })

  useEffect(() => {
    setMounted(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.1,
        staggerChildren: 0.12,
      },
    },
  }

  const lineVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-obsidian"
      style={{ minHeight: '100svh' }}
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Deep gradient bg */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 60% 40%, rgba(30, 20, 10, 0.8) 0%, transparent 70%),
              radial-gradient(ellipse 60% 80% at 30% 70%, rgba(20, 15, 8, 0.6) 0%, transparent 70%),
              linear-gradient(180deg, #040404 0%, #080808 40%, #0C0B09 100%)
            `,
          }}
        />

        {/* Architectural grid lines */}
        <motion.div
          className="absolute inset-0 opacity-[0.03]"
          style={{ y: springY1, willChange: 'transform' }}
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F2EDE4" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </motion.div>

        {/* Gold orb top right */}
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201, 168, 112, 0.06) 0%, transparent 70%)',
            y: y2,
            filter: 'blur(40px)',
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />

        {/* Gold orb bottom left */}
        <motion.div
          className="absolute bottom-0 left-0 w-128 h-128 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201, 168, 112, 0.04) 0%, transparent 70%)',
            filter: 'blur(60px)',
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Vertical label — left side */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-3 writing-vertical"
          style={{ zIndex: 2 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '9px',
              letterSpacing: '0.3em',
              color: 'rgba(168, 168, 168, 0.5)',
              textTransform: 'uppercase',
            }}
          >
            Architecture Beyond Legacy
          </span>
        </motion.div>
      )}

      {/* Vertical label — right side */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute right-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4"
          style={{ zIndex: 2 }}
        >
          <div className="h-16 w-px" style={{ background: 'linear-gradient(to bottom, transparent, rgba(201, 168, 112, 0.4))' }} />
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '9px',
              letterSpacing: '0.3em',
              color: 'rgba(201, 168, 112, 0.6)',
              textTransform: 'uppercase',
              writingMode: 'vertical-rl',
            }}
          >
            Est. 2008
          </span>
        </motion.div>
      )}

      {/* Main content */}
      <motion.div
        style={{ opacity, scale: springScale, zIndex: 2, willChange: 'transform, opacity' }}
        className="relative container-luxury pt-32 pb-24 flex flex-col"
      >
        {mounted && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl"
          >
            {/* Pre-headline label */}
            <motion.div variants={fadeVariant} className="flex items-center gap-4 mb-10">
              <div className="h-px w-8" style={{ background: 'var(--color-gold)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.35em',
                  color: 'var(--color-gold)',
                  textTransform: 'uppercase',
                }}
              >
                Private Architecture & Design
              </span>
            </motion.div>

            {/* Main headline */}
            <div className="overflow-hidden mb-2">
              <motion.div variants={lineVariant}>
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3.5rem, 10vw, 9.5rem)',
                    fontWeight: 400,
                    letterSpacing: '-0.03em',
                    lineHeight: 0.92,
                    color: 'rgba(242, 237, 228, 0.9)',
                  }}
                >
                  Designing the
                </h1>
              </motion.div>
            </div>

            <div className="overflow-hidden mb-8">
              <motion.div variants={lineVariant}>
                <h1
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(3.5rem, 10vw, 9.5rem)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    letterSpacing: '-0.03em',
                    lineHeight: 0.92,
                    background: 'linear-gradient(135deg, #9A7A4A 0%, #C9A870 30%, #E2C997 55%, #C9A870 80%, #9A7A4A 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'shimmer 5s linear infinite',
                  }}
                >
                  Extraordinary.
                </h1>
              </motion.div>
            </div>

            {/* Separator line */}
            <motion.div
              variants={fadeVariant}
              className="flex items-center gap-6 mb-10"
            >
              <motion.div
                className="h-px"
                style={{ background: 'rgba(201, 168, 112, 0.25)' }}
                initial={{ width: 0 }}
                animate={{ width: '120px' }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '10px',
                  letterSpacing: '0.28em',
                  color: 'rgba(168, 168, 168, 0.6)',
                  textTransform: 'uppercase',
                }}
              >
                World-Class Atelier
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeVariant}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'rgba(168, 168, 168, 0.75)',
                maxWidth: '480px',
                marginBottom: '3rem',
              }}
            >
              We create private islands, billionaire residences, and iconic landmarks
              for clients who refuse to accept anything less than absolute perfection.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeVariant} className="flex flex-wrap items-center gap-5">
              <Link
                href="/projects"
                className="btn-luxury btn-outline-gold"
                data-cursor="hover"
              >
                <span>Explore Projects</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>

              <Link
                href="/contact"
                className="btn-luxury btn-gold"
                data-cursor="hover"
              >
                <span>Begin Inquiry</span>
              </Link>
            </motion.div>
          </motion.div>
        )}

        {/* Bottom stats */}
        {mounted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="flex items-end justify-between mt-24 pt-8"
            style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}
          >
            <div className="flex gap-12">
              {[
                { value: '47', label: 'Iconic Projects' },
                { value: '$12B+', label: 'Portfolio Value' },
                { value: '28', label: 'Countries' },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                      fontWeight: 400,
                      letterSpacing: '-0.02em',
                      color: 'var(--color-ivory)',
                      lineHeight: 1,
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-accent)',
                      fontSize: '10px',
                      letterSpacing: '0.2em',
                      color: 'var(--color-stone)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Scroll indicator */}
            <motion.div
              className="hidden md:flex items-center gap-3"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  letterSpacing: '0.25em',
                  color: 'rgba(168, 168, 168, 0.4)',
                  textTransform: 'uppercase',
                }}
              >
                Scroll
              </span>
              <svg width="16" height="28" viewBox="0 0 16 28" fill="none" style={{ opacity: 0.4 }}>
                <rect x="1" y="1" width="14" height="22" rx="7" stroke="#A8A8A8" strokeWidth="1"/>
                <motion.rect
                  x="7" y="5" width="2" height="6" rx="1"
                  fill="#A8A8A8"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
