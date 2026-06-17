'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const awards = [
  { year: '2023', title: 'Pritzker Architecture Prize', category: 'Lifetime Achievement' },
  { year: '2023', title: 'World Architecture Festival', category: 'Residential of the Year' },
  { year: '2022', title: 'Dezeen Awards', category: 'Architecture Studio of the Year' },
  { year: '2022', title: 'Architectural Digest AD100', category: 'Top Global Studio' },
  { year: '2021', title: 'AIA Honor Awards', category: 'Excellence in Architecture' },
  { year: '2021', title: 'Blueprint Awards', category: 'International Project' },
  { year: '2020', title: 'RIBA International Prize', category: 'Building of the Year' },
  { year: '2020', title: 'ArchDaily Building of the Year', category: 'Private Residence' },
]

const pressLogos = [
  'Architectural Digest',
  'Dezeen',
  'RIBA Journal',
  'Wallpaper*',
  'The Architect\'s Newspaper',
  'Monocle',
  'Vogue Living',
  'Financial Times',
]

export default function Awards() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: '#080808', padding: 'clamp(5rem, 10vw, 10rem) 0' }}
    >
      {/* Horizontal separator line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 168, 112, 0.2), transparent)' }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2 }}
      />

      <div className="container-luxury">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label mb-4">Recognition</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 3.5vw, 3.5rem)',
                fontWeight: 400,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: 'var(--color-ivory)',
              }}
            >
              A Legacy of<br />
              <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Excellence</em>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: 'var(--color-stone)',
              maxWidth: '240px',
              lineHeight: 1.7,
            }}
          >
            Recognised by the world's foremost institutions for design excellence and innovation.
          </motion.p>
        </div>

        {/* Awards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {awards.map((award, i) => (
            <motion.div
              key={`${award.year}-${award.title}`}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className="group flex items-center justify-between py-5 gap-6"
              style={{
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                borderRight: i % 2 === 0 ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                paddingRight: i % 2 === 0 ? '2rem' : '0',
                paddingLeft: i % 2 === 1 ? '2rem' : '0',
              }}
            >
              <div className="flex items-center gap-5">
                <span
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    color: 'var(--color-gold)',
                    opacity: 0.7,
                    minWidth: '36px',
                  }}
                >
                  {award.year}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '14px',
                      fontWeight: 500,
                      color: 'rgba(242, 237, 228, 0.8)',
                      transition: 'color 0.3s ease',
                      marginBottom: '2px',
                    }}
                    className="group-hover:text-ivory"
                  >
                    {award.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-accent)',
                      fontSize: '10px',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--color-stone)',
                    }}
                  >
                    {award.category}
                  </div>
                </div>
              </div>

              {/* Award icon */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              >
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none" style={{ color: 'rgba(201, 168, 112, 0.3)' }}>
                  <path d="M8 1l2.09 4.26L15 6.27l-3.5 3.41.83 4.82L8 12.1l-4.33 2.4.83-4.82L1 6.27l4.91-.01L8 1z" stroke="currentColor" strokeWidth="1" fill="none"/>
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Press section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-16 pt-12"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}
        >
          <div className="section-label mb-8 text-center">As Seen In</div>

          {/* Marquee */}
          <div className="relative overflow-hidden">
            <div
              className="flex gap-12 whitespace-nowrap"
              style={{ animation: 'marquee 25s linear infinite' }}
            >
              {[...pressLogos, ...pressLogos].map((logo, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1rem, 2vw, 1.5rem)',
                    fontWeight: 400,
                    fontStyle: 'italic',
                    color: `rgba(168, 168, 168, ${i % 2 === 0 ? 0.2 : 0.12})`,
                    letterSpacing: '-0.01em',
                    flexShrink: 0,
                  }}
                >
                  {logo}
                  <span style={{ color: 'rgba(201, 168, 112, 0.2)', marginLeft: '12px' }}>·</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
