'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const leadership = [
  {
    name: 'Alistair Voss',
    title: 'Founding Principal',
    bio: 'Alistair Voss established Obsidian Atelier in 2008 following twelve years at some of the world\'s most celebrated practices. His work is defined by a rigorous pursuit of material and spatial excellence.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=85',
    education: 'AA School, London / ETH Zurich',
  },
  {
    name: 'Mei Lin Kovač',
    title: 'Design Director',
    bio: 'Mei Lin leads the studio\'s design team with an approach that merges rigorous technical thinking with a deeply sensory understanding of space and material.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=85',
    education: 'GSD Harvard / Tsinghua University',
  },
  {
    name: 'Carlos Reyes',
    title: 'Director of Technology',
    bio: 'Carlos oversees the technical delivery of all projects, bringing parametric design expertise and a deep knowledge of construction systems to Obsidian\'s most complex commissions.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=85',
    education: 'Columbia GSAPP / TU Delft',
  },
  {
    name: 'Isabelle Marchetti',
    title: 'Head of Interiors',
    bio: 'Isabelle brings extraordinary refinement to Obsidian\'s interior commissions, drawing on a decade of experience designing for private clients and luxury hospitality.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=85',
    education: 'Central Saint Martins / ECAL',
  },
]

const values = [
  {
    title: 'Absolute Commitment',
    description: 'We undertake only those projects to which we can give our complete attention. We do not dilute our focus across an excessive number of commissions.',
  },
  {
    title: 'Material Integrity',
    description: 'Every material we use is selected for its inherent qualities — its beauty, durability, and character over time. We reject substitution and compromise.',
  },
  {
    title: 'Client Discretion',
    description: 'The trust of our clients is the foundation of everything we do. We maintain absolute confidentiality and handle every project with the utmost discretion.',
  },
  {
    title: 'Enduring Beauty',
    description: 'We design for the long term. Our buildings are meant to be more beautiful in fifty years than they are today, deepening in character as they age.',
  },
]

const process = [
  { phase: 'I', title: 'Discovery', description: 'We begin by listening. Extended conversations explore your vision, aspirations, and the life you wish to create within your project.' },
  { phase: 'II', title: 'Concept', description: 'Our principal architect develops a singular concept — a governing idea that will direct every decision throughout the project.' },
  { phase: 'III', title: 'Development', description: 'The concept is developed in meticulous detail across all disciplines, with every component and material considered at full resolution.' },
  { phase: 'IV', title: 'Delivery', description: 'We maintain direct oversight throughout construction, ensuring that the realised project fully honours the vision established at concept.' },
]

export default function AboutPage() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })

  return (
    <div className="bg-obsidian min-h-screen" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div ref={headerRef} className="container-luxury pt-20 pb-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="flex items-center gap-4 mb-6">
          <div className="h-px w-6 bg-gold" />
          <span className="section-label">The Studio</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 0.95, color: 'var(--color-ivory)' }}
        >
          About<br /><em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Obsidian</em>
        </motion.h1>
      </div>

      {/* Story section */}
      <AboutSection />

      {/* Values */}
      <ValuesSection />

      {/* Process */}
      <ProcessSection />

      {/* Leadership */}
      <LeadershipSection />

      {/* CTA */}
      <div className="container-luxury py-20 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 4rem)', fontWeight: 400, letterSpacing: '-0.03em', color: 'var(--color-ivory)', marginBottom: '1.5rem' }}>
          Work With Us
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--color-stone)', maxWidth: '360px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontWeight: 300 }}>
          We accept a very limited number of new commissions each year. We invite you to begin a conversation.
        </p>
        <Link href="/contact" className="btn-luxury btn-gold inline-flex">
          <span>Begin Inquiry</span>
        </Link>
      </div>
    </div>
  )
}

function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} className="container-luxury py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 3rem)', fontWeight: 400, letterSpacing: '-0.02em', color: 'var(--color-ivory)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Founded on the conviction that<br /><em style={{ color: 'rgba(201,168,112,0.85)' }}>great architecture changes lives.</em>
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.85, color: 'rgba(168,168,168,0.75)', fontWeight: 300, marginBottom: '1rem' }}>
            Obsidian Atelier was established in 2008 by Alistair Voss with a singular purpose: to create architecture that transforms the experience of living. Not architecture as background — but architecture as the central act of a life fully lived.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.85, color: 'rgba(168,168,168,0.75)', fontWeight: 300, marginBottom: '1rem' }}>
            We have since completed 47 projects across 28 countries, from private island residences to iconic urban landmarks. Each project, regardless of scale, receives the same level of personal commitment and creative intensity.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.85, color: 'rgba(168,168,168,0.75)', fontWeight: 300 }}>
            Our practice operates as a true atelier — a small, expert team working closely with each client, maintaining absolute quality control from first sketch to final installation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden img-zoom" style={{ height: '480px' }}>
            <Image
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Obsidian Atelier Studio"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(8,8,8,0.2), transparent)' }} />
          </div>
          <div className="absolute -bottom-4 -right-4 p-5" style={{ background: 'rgba(8,8,8,0.95)', border: '1px solid rgba(201,168,112,0.2)' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 400, color: 'var(--color-gold)', lineHeight: 1 }}>47</div>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(168,168,168,0.5)' }}>Projects</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

function ValuesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} id="process" className="py-16 lg:py-24" style={{ background: '#0A0A08', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container-luxury">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-12">
          <div className="section-label mb-4">Founding Principles</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', fontWeight: 400, letterSpacing: '-0.03em', color: 'var(--color-ivory)', lineHeight: 1 }}>
            Our Values
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              className="p-8"
              style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}
            >
              <div className="h-px w-8 mb-5" style={{ background: 'var(--color-gold)', opacity: 0.5 }} />
              <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-ivory)', marginBottom: '0.75rem' }}>
                {value.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.75, color: 'rgba(168,168,168,0.65)', fontWeight: 300 }}>
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} id="process" className="container-luxury py-16 lg:py-24" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-12">
        <div className="section-label mb-4">How We Work</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', fontWeight: 400, letterSpacing: '-0.03em', color: 'var(--color-ivory)', lineHeight: 1 }}>
          Our Process
        </h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {process.map((step, i) => (
          <motion.div
            key={step.phase}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', fontWeight: 400, fontStyle: 'italic', color: 'rgba(201,168,112,0.12)', lineHeight: 1, marginBottom: '0.75rem' }}>
              {step.phase}
            </div>
            <div className="h-px w-8 mb-4" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-ivory)', marginBottom: '0.75rem' }}>
              {step.title}
            </h3>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.75, color: 'rgba(168,168,168,0.6)', fontWeight: 300 }}>
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function LeadershipSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <div ref={ref} id="leadership" className="py-16 lg:py-24" style={{ background: '#0A0A08', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container-luxury">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-12">
          <div className="section-label mb-4">The Team</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', fontWeight: 400, letterSpacing: '-0.03em', color: 'var(--color-ivory)', lineHeight: 1 }}>
            Leadership
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {leadership.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden img-zoom mb-5" style={{ height: '320px' }}>
                <Image src={person.image} alt={person.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700" sizes="25vw" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.8) 100%)' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 400, letterSpacing: '-0.01em', color: 'var(--color-ivory)', marginBottom: '2px' }}>
                {person.name}
              </h3>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '10px' }}>
                {person.title}
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.7, color: 'rgba(168,168,168,0.6)', fontWeight: 300, marginBottom: '8px' }}>
                {person.bio}
              </p>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'rgba(107,107,107,0.7)', fontStyle: 'italic' }}>
                {person.education}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
