'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const words = [
  'We', 'believe', 'architecture', 'is', 'not', 'merely', 'the',
  'art', 'of', 'building,', 'but', 'the', 'art', 'of', 'shaping',
  'how', 'human', 'beings', 'experience', 'the', 'world.'
]

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-15% 0px' })
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #0C0A08 50%, #080808 100%)',
        padding: 'clamp(6rem, 12vw, 12rem) 0',
      }}
    >
      {/* Background elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: parallaxY }}
      >
        {/* Giant background letter */}
        <div
          className="absolute -left-20 top-1/2 -translate-y-1/2 select-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(200px, 30vw, 500px)',
            fontWeight: 400,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(201, 168, 112, 0.04)',
            lineHeight: 1,
            letterSpacing: '-0.05em',
          }}
        >
          O
        </div>
      </motion.div>

      {/* Decorative lines */}
      <motion.div
        className="absolute right-0 top-0 h-full w-px pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(201, 168, 112, 0.15), transparent)',
        }}
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      <div className="container-luxury relative">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px w-8 bg-gold" />
          <span className="section-label">Our Philosophy</span>
        </motion.div>

        {/* Statement quote */}
        <div className="max-w-5xl">
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 4vw, 3.8rem)',
              fontWeight: 400,
              lineHeight: 1.25,
              letterSpacing: '-0.02em',
              color: 'var(--color-ivory)',
            }}
          >
            {words.map((word, i) => (
              <span key={i} style={{ overflow: 'hidden', display: 'inline-block', marginRight: '0.25em' }}>
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={inView ? { y: '0%', opacity: 1 } : {}}
                  transition={{
                    duration: 0.75,
                    delay: 0.2 + i * 0.05,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>
        </div>

        {/* Attribution and callouts */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {[
            {
              number: '01',
              title: 'Contextual Mastery',
              body: 'Every project emerges from deep engagement with its environment, culture, and the singular aspirations of its owner.',
            },
            {
              number: '02',
              title: 'Material Honesty',
              body: 'We select only the world\'s finest materials, rejecting compromise in pursuit of absolute integrity of craft.',
            },
            {
              number: '03',
              title: 'Timeless Vision',
              body: 'Our designs resist fashion and trend, pursuing instead a refined language that endures across generations.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              <div
                className="absolute -top-4 left-0"
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  letterSpacing: '0.25em',
                  color: 'rgba(201, 168, 112, 0.4)',
                }}
              >
                {item.number}
              </div>

              <div
                className="mb-4 mt-2 h-px w-8"
                style={{ background: 'rgba(201, 168, 112, 0.3)' }}
              />

              <h3
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--color-ivory-dark)',
                  marginBottom: '12px',
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  lineHeight: 1.8,
                  color: 'rgba(168, 168, 168, 0.7)',
                  fontWeight: 300,
                }}
              >
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
