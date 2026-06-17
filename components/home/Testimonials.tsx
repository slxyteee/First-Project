'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    quote: 'Obsidian Atelier did not simply design our home — they created the context in which our family will write the most important chapters of our lives. The result transcends any notion of architecture I had previously held.',
    author: 'Maximilian von Eckhardt',
    title: 'Industrialist & Collector',
    location: 'Bavaria, Germany',
    project: 'Von Eckhardt Estate',
  },
  {
    quote: 'I have worked with the finest studios on three continents. Nothing compares to what Obsidian Atelier produces. Their command of space, light, and material is absolutely without precedent.',
    author: 'Yasmin Al-Rashid',
    title: 'CEO, Meridian Holdings',
    location: 'Dubai, UAE',
    project: 'Cerulean Tower Penthouse',
  },
  {
    quote: 'The atelier understood our vision in ways we could not articulate ourselves. They translated our aspirations into something far more magnificent than we imagined possible.',
    author: 'James Whitmore III',
    title: 'Private Equity Principal',
    location: 'Greenwich, Connecticut',
    project: 'Whitmore Family Estate',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })
  const [active, setActive] = useState(0)

  const next = () => setActive((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #0C0B09 50%, #080808 100%)',
        padding: 'clamp(5rem, 10vw, 10rem) 0',
      }}
    >
      {/* Decorative quote mark */}
      <div
        className="absolute left-1/2 top-12 -translate-x-1/2 select-none pointer-events-none"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(150px, 20vw, 320px)',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(201, 168, 112, 0.04)',
          lineHeight: 1,
          fontWeight: 400,
        }}
      >
        "
      </div>

      <div className="container-luxury relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-14"
        >
          <div className="h-px w-8 bg-gold" />
          <span className="section-label">Client Voices</span>
        </motion.div>

        {/* Testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-4xl"
          >
            <blockquote
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.4rem, 3vw, 2.6rem)',
                fontWeight: 400,
                fontStyle: 'italic',
                lineHeight: 1.4,
                letterSpacing: '-0.02em',
                color: 'rgba(242, 237, 228, 0.85)',
                marginBottom: '2.5rem',
              }}
            >
              "{testimonials[active].quote}"
            </blockquote>

            <div className="flex items-center gap-5">
              {/* Avatar placeholder */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(201, 168, 112, 0.1)',
                  border: '1px solid rgba(201, 168, 112, 0.2)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '18px',
                    color: 'rgba(201, 168, 112, 0.7)',
                    fontWeight: 400,
                  }}
                >
                  {testimonials[active].author[0]}
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: 'var(--color-ivory)',
                    marginBottom: '3px',
                  }}
                >
                  {testimonials[active].author}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '12px',
                    color: 'var(--color-stone)',
                  }}
                >
                  {testimonials[active].title} · {testimonials[active].location}
                </div>
              </div>

              <div
                className="ml-4 pl-4"
                style={{ borderLeft: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '9px',
                    letterSpacing: '0.2em',
                    color: 'var(--color-gold)',
                    textTransform: 'uppercase',
                    marginBottom: '2px',
                  }}
                >
                  Project
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '12px',
                    color: 'rgba(242, 237, 228, 0.5)',
                  }}
                >
                  {testimonials[active].project}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 flex items-center justify-between"
        >
          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="relative overflow-hidden"
                style={{
                  width: active === i ? '28px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: active === i ? 'var(--color-gold)' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 flex items-center justify-center transition-all duration-300 hover:border-gold"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ color: 'rgba(242,237,228,0.5)' }}>
                <path d="M15 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
            </button>
            <button
              onClick={next}
              className="w-10 h-10 flex items-center justify-center transition-all duration-300"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ color: 'rgba(242,237,228,0.5)' }}>
                <path d="M1 6h14M10 1l5 5-5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
