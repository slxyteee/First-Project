'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const allProjects = [
  {
    id: 'atlas-island',
    title: 'Atlas Island Residence',
    location: 'Maldives Atoll, Indian Ocean',
    year: '2023',
    category: 'Private Island',
    area: '40 acres',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=85',
    featured: true,
  },
  {
    id: 'cerulean-tower',
    title: 'Cerulean Tower',
    location: 'Dubai, UAE',
    year: '2022',
    category: 'Landmark',
    area: '320,000 m²',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
    featured: true,
  },
  {
    id: 'obsidian-ridge',
    title: 'Obsidian Ridge Estate',
    location: 'Aspen, Colorado',
    year: '2023',
    category: 'Residence',
    area: '2,600 m²',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    featured: true,
  },
  {
    id: 'aurora-resort',
    title: 'Aurora Mountain Resort',
    location: 'Swiss Alps, Switzerland',
    year: '2022',
    category: 'Hospitality',
    area: '85,000 m²',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
    featured: false,
  },
  {
    id: 'kyoto-embassy',
    title: 'Kyoto Cultural Embassy',
    location: 'Kyoto, Japan',
    year: '2021',
    category: 'Cultural Institution',
    area: '12,400 m²',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=85',
    featured: false,
  },
  {
    id: 'meridian-terminal',
    title: 'Meridian Private Terminal',
    location: 'Geneva, Switzerland',
    year: '2021',
    category: 'Aviation',
    area: '8,200 m²',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
    featured: false,
  },
  {
    id: 'sanctuary-bali',
    title: 'The Sanctuary Resort',
    location: 'Ubud, Bali',
    year: '2022',
    category: 'Hospitality',
    area: '32,000 m²',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=85',
    featured: false,
  },
  {
    id: 'whitmore-estate',
    title: 'Whitmore Family Estate',
    location: 'Greenwich, Connecticut',
    year: '2020',
    category: 'Residence',
    area: '3,400 m²',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    featured: false,
  },
]

const categories = ['All', 'Residence', 'Private Island', 'Landmark', 'Hospitality', 'Aviation', 'Cultural Institution']

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })

  const filtered = activeFilter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter)

  return (
    <div className="bg-obsidian min-h-screen" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Page Header */}
      <div
        ref={headerRef}
        className="container-luxury pt-20 pb-14"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-6 bg-gold" />
          <span className="section-label">Our Work</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 6rem)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 0.95,
              color: 'var(--color-ivory)',
            }}
          >
            Selected<br />
            <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Projects</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              lineHeight: 1.7,
              color: 'var(--color-stone)',
              maxWidth: '280px',
              fontWeight: 300,
            }}
          >
            47 projects across 28 countries. Each one a singular vision brought to absolute completion.
          </motion.p>
        </div>
      </div>

      {/* Filter Bar */}
      <div
        className="container-luxury py-6"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '8px 16px',
                border: '1px solid',
                borderColor: activeFilter === cat ? 'rgba(201, 168, 112, 0.6)' : 'rgba(255,255,255,0.08)',
                color: activeFilter === cat ? 'var(--color-gold-light)' : 'var(--color-stone)',
                background: activeFilter === cat ? 'rgba(201, 168, 112, 0.07)' : 'transparent',
                transition: 'all 0.3s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="container-luxury py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-stone)', fontSize: '15px' }}>
              No projects in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: typeof allProjects[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block relative overflow-hidden"
      style={{ height: '380px', background: '#111' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="view"
    >
      {/* Image */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        </motion.div>
      </div>

      {/* Gradient */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.88) 100%)' }}
      />

      {/* Top badge */}
      <div className="absolute top-4 left-4">
        <span style={{
          fontFamily: 'var(--font-accent)',
          fontSize: '9px',
          fontWeight: 600,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: 'rgba(201, 168, 112, 0.9)',
          background: 'rgba(8,8,8,0.55)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(201,168,112,0.2)',
          padding: '4px 10px',
        }}>
          {project.category}
        </span>
      </div>

      <div className="absolute top-4 right-4">
        <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'rgba(168,168,168,0.5)', letterSpacing: '0.08em' }}>
          {project.year}
        </span>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <motion.div
          animate={{ y: hovered ? -4 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.2rem, 1.8vw, 1.5rem)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            color: 'var(--color-ivory)',
            marginBottom: '4px',
            lineHeight: 1.1,
          }}>
            {project.title}
          </h3>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(168,168,168,0.65)' }}>
            {project.location}
          </div>
        </motion.div>

        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 mt-3"
        >
          <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)' }}>
            View Project
          </span>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
            <path d="M1 5h12M8 1l4 4-4 4" stroke="#C9A870" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </motion.div>
      </div>
    </Link>
  )
}
