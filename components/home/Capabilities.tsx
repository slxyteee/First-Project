'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const services = [
  {
    id: 'architecture',
    number: '01',
    title: 'Private Architecture',
    description: 'Bespoke residences, private islands, and estates conceived for those who define their own standards of living.',
    deliverables: ['Master Planning', 'Structural Design', 'Permit Navigation', 'Project Direction'],
    href: '/services#architecture',
  },
  {
    id: 'interior',
    number: '02',
    title: 'Interior Design',
    description: 'Total environments crafted from the finest materials, combining function and aesthetic at the highest possible level.',
    deliverables: ['Spatial Planning', 'Material Curation', 'Furniture Commissioning', 'Art Direction'],
    href: '/services#interior',
  },
  {
    id: 'hospitality',
    number: '03',
    title: 'Luxury Hospitality',
    description: 'Resorts and retreats that set new global benchmarks in luxury. Places where guests forget the rest of the world exists.',
    deliverables: ['Resort Planning', 'Spa Design', 'F&B Environments', 'Brand Architecture'],
    href: '/services#hospitality',
  },
  {
    id: 'urban',
    number: '04',
    title: 'Urban Planning',
    description: 'Masterplanning entire districts, cultural campuses, and urban interventions with purpose and elegance.',
    deliverables: ['District Planning', 'Cultural Institutions', 'Mixed-Use Development', 'Public Space'],
    href: '/services#urban',
  },
  {
    id: 'aviation',
    number: '05',
    title: 'Aviation Infrastructure',
    description: 'Private terminal facilities and aviation compounds that reflect the standards of those who occupy them.',
    deliverables: ['Terminal Design', 'Hangar Architecture', 'FBO Facilities', 'Runway Planning'],
    href: '/services#aviation',
  },
]

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })
  const [activeService, setActiveService] = useState(0)

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: '#0A0A08',
        padding: 'clamp(5rem, 10vw, 10rem) 0',
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse 50% 50% at 90% 50%, rgba(201, 168, 112, 0.03) 0%, transparent 100%)`,
        }}
      />

      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Header */}
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="section-label mb-5">Our Capabilities</div>

              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 4vw, 4rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: 'var(--color-ivory)',
                  marginBottom: '1.5rem',
                }}
              >
                Every Discipline.
                <br />
                <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>One Atelier.</em>
              </h2>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  lineHeight: 1.8,
                  color: 'rgba(168, 168, 168, 0.7)',
                  fontWeight: 300,
                  maxWidth: '360px',
                  marginBottom: '2.5rem',
                }}
              >
                We offer complete design authority across all disciplines. Our integrated
                team ensures perfect cohesion from initial concept through final installation.
              </p>

              <Link href="/services" className="btn-luxury btn-outline-gold">
                <span>Explore Services</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M1 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                </svg>
              </Link>
            </motion.div>

            {/* Active service preview */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="hidden lg:block mt-12 p-6"
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <div className="section-label mb-4 text-stone">Deliverables</div>
                <div className="grid grid-cols-2 gap-2">
                  {services[activeService].deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-gold opacity-60" />
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '13px',
                          color: 'rgba(168, 168, 168, 0.7)',
                          fontWeight: 300,
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Services list */}
          <div className="flex flex-col">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                className="group relative"
                onMouseEnter={() => setActiveService(i)}
              >
                <Link href={service.href}>
                  <div
                    className="py-6 lg:py-8 flex items-start gap-6 transition-all duration-400"
                    style={{
                      borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                      opacity: activeService === i ? 1 : 0.55,
                    }}
                  >
                    {/* Number */}
                    <span
                      style={{
                        fontFamily: 'var(--font-accent)',
                        fontSize: '10px',
                        letterSpacing: '0.2em',
                        color: activeService === i ? 'var(--color-gold)' : 'var(--color-stone)',
                        transition: 'color 0.3s ease',
                        paddingTop: '4px',
                        minWidth: '28px',
                      }}
                    >
                      {service.number}
                    </span>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(1.3rem, 2vw, 1.75rem)',
                            fontWeight: 400,
                            letterSpacing: '-0.02em',
                            color: activeService === i ? 'var(--color-ivory)' : 'rgba(242, 237, 228, 0.7)',
                            transition: 'color 0.3s ease',
                            lineHeight: 1,
                          }}
                        >
                          {service.title}
                        </h3>

                        <motion.div
                          animate={{ x: activeService === i ? 0 : -8, opacity: activeService === i ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <svg width="20" height="14" viewBox="0 0 20 14" fill="none" style={{ color: 'var(--color-gold)' }}>
                            <path d="M1 7h18M13 1l6 6-6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                          </svg>
                        </motion.div>
                      </div>

                      <motion.p
                        animate={{ height: activeService === i ? 'auto' : 0, opacity: activeService === i ? 1 : 0 }}
                        transition={{ duration: 0.35 }}
                        style={{
                          overflow: 'hidden',
                          fontFamily: 'var(--font-body)',
                          fontSize: '14px',
                          lineHeight: 1.7,
                          color: 'rgba(168, 168, 168, 0.7)',
                          fontWeight: 300,
                          marginTop: activeService === i ? '10px' : '0',
                        }}
                      >
                        {service.description}
                      </motion.p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
