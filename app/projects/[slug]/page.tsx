'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const projects: Record<string, {
  title: string
  subtitle: string
  location: string
  year: string
  category: string
  area: string
  client: string
  status: string
  description: string[]
  heroImage: string
  images: string[]
  stats: { label: string; value: string }[]
  awards: string[]
}> = {
  'atlas-island': {
    title: 'Atlas Island Residence',
    subtitle: 'A private world of absolute perfection',
    location: 'Maldives Atoll, Indian Ocean',
    year: '2023',
    category: 'Private Island',
    area: '40 acres / 162,000 m²',
    client: 'Private',
    status: 'Completed',
    description: [
      'Atlas Island represents the ultimate expression of private luxury — a complete world unto itself, designed for a client who demanded nothing less than the reinvention of what private living could mean.',
      'The 40-acre atoll was transformed over six years of meticulous design and construction into fourteen interconnected pavilions, each responding to the extraordinary natural environment of the Indian Ocean.',
      'The architecture draws on vernacular Maldivian forms while embracing an entirely contemporary material language of volcanic stone, weathered bronze, and hand-woven natural textiles. Each structure breathes with its environment, designed to channel prevailing winds and frame specific views of the surrounding reef.',
      'A living coral restoration program, designed in collaboration with marine biologists, regenerates the reef system that surrounds the island. The programme has become one of the most successful coral restoration projects in the world, restoring over three hectares of reef habitat.',
    ],
    heroImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2400&q=90',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1600&q=85',
    ],
    stats: [
      { label: 'Total Area', value: '40 acres' },
      { label: 'Pavilions', value: '14' },
      { label: 'Duration', value: '6 Years' },
      { label: 'Budget', value: 'Confidential' },
    ],
    awards: [
      'World Architecture Festival — Residential of the Year 2023',
      'Architectural Digest AD100 — Project of the Year',
      'Dezeen Awards — Private Residence 2023',
    ],
  },
  'cerulean-tower': {
    title: 'Cerulean Tower',
    subtitle: 'Redefining the vertical city',
    location: 'Dubai, UAE',
    year: '2022',
    category: 'Landmark',
    area: '320,000 m²',
    client: 'Meridian Holdings',
    status: 'Completed',
    description: [
      'Cerulean Tower rises 420 metres above the Dubai skyline as a singular statement of architectural ambition — a supertower conceived not merely as real estate, but as an icon of what the 21st century city can aspire to.',
      'The tower\'s form is derived from the mathematics of fluid dynamics, its faceted glass exterior refracting light in constantly shifting patterns throughout the day. At sunrise, the building appears to glow from within; at sunset, it becomes a luminous vertical stripe on the horizon.',
      'The 87-storey structure houses 120 ultra-luxury residences, a six-star hotel, three levels of cultural programming, and a public observatory at the apex that has become one of the most visited destinations in the UAE.',
    ],
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2400&q=90',
    images: [
      'https://images.unsplash.com/photo-1486325252454-65f49b427b7e?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1597138804456-e7dca7f59d54?auto=format&fit=crop&w=1600&q=85',
    ],
    stats: [
      { label: 'Height', value: '420m' },
      { label: 'Floors', value: '87' },
      { label: 'Residences', value: '120' },
      { label: 'Area', value: '320,000 m²' },
    ],
    awards: [
      'CTBUH Award — Best Tall Building Middle East 2022',
      'AIA Honor Award — Excellence in Architecture',
    ],
  },
  'obsidian-ridge': {
    title: 'Obsidian Ridge Estate',
    subtitle: 'A fortress of silence in the mountains',
    location: 'Aspen, Colorado',
    year: '2023',
    category: 'Residence',
    area: '2,600 m²',
    client: 'Private',
    status: 'Completed',
    description: [
      'Carved into the granite ridgeline at 9,200 feet elevation, Obsidian Ridge Estate is a home that seems to have grown from the mountain itself. The project demanded both structural ingenuity and absolute sensitivity to one of the most dramatic landscapes in North America.',
      'The 28,000 square foot residence is organized around a central spine that follows the natural topography, with three principal wings anchored into the bedrock at different elevations. The effect is of a home that descends organically through the landscape, offering different visual relationships with the surrounding peaks from each space.',
      'Materials were selected to honor the setting: hand-quarried Colorado sandstone, blackened steel, and reclaimed timber from Colorado lodgepole pine forests damaged by beetle kill — a material choice that is both locally resonant and ecologically meaningful.',
    ],
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=90',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
    ],
    stats: [
      { label: 'Area', value: '2,600 m²' },
      { label: 'Elevation', value: '9,200 ft' },
      { label: 'Bedrooms', value: '8' },
      { label: 'Duration', value: '4 Years' },
    ],
    awards: [
      'RIBA International Prize — Residential Shortlist 2023',
      'Architectural Digest — House of the Year',
    ],
  },
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects[params.slug]
  if (!project) notFound()

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <div ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={project.heroImage} alt={project.title} fill className="object-cover" priority />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(8,8,8,0.3) 0%, transparent 30%, transparent 50%, rgba(8,8,8,0.95) 100%)' }}
          />
        </motion.div>

        {/* Back button */}
        <div className="absolute top-24 left-0 right-0">
          <div className="container-luxury">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 group"
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(168,168,168,0.6)',
              }}
            >
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path d="M15 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
              </svg>
              All Projects
            </Link>
          </div>
        </div>

        {/* Hero content */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 container-luxury pb-16"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '9px',
                fontWeight: 600,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'rgba(201,168,112,0.9)',
                background: 'rgba(8,8,8,0.55)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(201,168,112,0.2)',
                padding: '4px 12px',
              }}>
                {project.category}
              </span>
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'rgba(168,168,168,0.5)' }}>
                {project.location}
              </span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 7vw, 7rem)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 0.92,
              color: 'var(--color-ivory)',
            }}>
              {project.title}
            </h1>

            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 1.8vw, 1.5rem)',
              fontStyle: 'italic',
              color: 'rgba(201,168,112,0.7)',
              marginTop: '0.5rem',
            }}>
              {project.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Project details */}
      <div className="container-luxury py-16 lg:py-24">
        {/* Stats bar */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 pb-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '6px' }}>
                {stat.label}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', fontWeight: 400, color: 'var(--color-ivory)', letterSpacing: '-0.02em' }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
          <div>
            {project.description.slice(0, 2).map((para, i) => (
              <p key={i} style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)',
                lineHeight: 1.85,
                color: 'rgba(168,168,168,0.8)',
                fontWeight: 300,
                marginBottom: '1.5rem',
              }}>
                {para}
              </p>
            ))}
          </div>
          <div>
            {project.description.slice(2).map((para, i) => (
              <p key={i} style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.95rem, 1.3vw, 1.05rem)',
                lineHeight: 1.85,
                color: 'rgba(168,168,168,0.8)',
                fontWeight: 300,
                marginBottom: '1.5rem',
              }}>
                {para}
              </p>
            ))}

            {/* Project info */}
            <div className="mt-6 pt-6 grid grid-cols-2 gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {[
                { label: 'Year', value: project.year },
                { label: 'Client', value: project.client },
                { label: 'Status', value: project.status },
                { label: 'Location', value: project.location },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '4px' }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(242,237,228,0.7)' }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {project.images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden img-zoom"
              style={{ height: i === 0 ? '540px' : '400px', gridColumn: i === 0 ? 'span 2 / span 2' : undefined }}
            >
              <Image src={img} alt={`${project.title} — ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 70%, rgba(8,8,8,0.5) 100%)' }} />
            </div>
          ))}
        </div>

        {/* Awards */}
        {project.awards.length > 0 && (
          <div className="mb-16 p-8" style={{ border: '1px solid rgba(201,168,112,0.15)', background: 'rgba(201,168,112,0.02)' }}>
            <div className="section-label mb-5">Recognition</div>
            <div className="flex flex-col gap-3">
              {project.awards.map((award) => (
                <div key={award} className="flex items-center gap-3">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none" style={{ color: 'rgba(201,168,112,0.5)', flexShrink: 0 }}>
                    <path d="M6 1l1.5 3L11 4.5l-2.5 2.5.6 3.5L6 8.8l-3.1 1.7.6-3.5L1 4.5 4.5 4z" stroke="currentColor" strokeWidth="1" fill="none"/>
                  </svg>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(168,168,168,0.7)' }}>
                    {award}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next project / CTA */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <Link href="/projects" className="flex items-center gap-3 group">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" style={{ color: 'rgba(168,168,168,0.5)' }}>
              <path d="M15 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
            <span style={{ fontFamily: 'var(--font-accent)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,168,168,0.5)' }}>
              All Projects
            </span>
          </Link>

          <Link href="/contact" className="btn-luxury btn-gold">
            <span>Discuss Your Project</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
