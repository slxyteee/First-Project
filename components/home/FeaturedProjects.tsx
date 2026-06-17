'use client'

import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const projects = [
  {
    id: 'atlas-island',
    title: 'Atlas Island Residence',
    location: 'Maldives Atoll, Indian Ocean',
    year: '2023',
    category: 'Private Island',
    description: 'A 40-acre private island transformed into the world\'s most exclusive private residence, featuring 14 pavilions and a coral restoration program.',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=2000&q=85',
    color: '#1A2A3A',
    size: 'hero',
  },
  {
    id: 'cerulean-tower',
    title: 'Cerulean Tower',
    location: 'Dubai, UAE',
    year: '2022',
    category: 'Iconic Landmark',
    description: 'A 420-meter ultra-luxury residential supertower redefining the Dubai skyline.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=85',
    color: '#1A1A2A',
    size: 'secondary',
  },
  {
    id: 'obsidian-ridge',
    title: 'Obsidian Ridge Estate',
    location: 'Aspen, Colorado',
    year: '2023',
    category: 'Mountain Residence',
    description: 'A 28,000 sq ft mountain fortress integrated seamlessly into a Colorado ridge.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    color: '#1C1A18',
    size: 'secondary',
  },
]

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: '-10% 0px' })
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <section ref={sectionRef} className="relative bg-obsidian py-32 lg:py-44 overflow-hidden">
      {/* Background accent */}
      <motion.div
        className="absolute right-0 top-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201, 168, 112, 0.04) 0%, transparent 70%)',
          y: bgY,
        }}
      />

      <div className="container-luxury">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">Selected Work</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4vw, 4rem)',
                fontWeight: 400,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: 'var(--color-ivory)',
              }}
            >
              Defining the<br />
              <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Pinnacle of Form</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden md:block"
          >
            <Link
              href="/projects"
              className="flex items-center gap-3 group"
            >
              <span
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(201, 168, 112, 0.7)',
                  transition: 'color 0.3s ease',
                }}
                className="group-hover:text-gold-light"
              >
                View All Projects
              </span>
              <motion.div
                className="w-8 h-px"
                style={{ background: 'var(--color-gold-dark)', originX: 0 }}
                whileHover={{ scaleX: 1.5 }}
              />
            </Link>
          </motion.div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* Hero project */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <ProjectCard project={projects[0]} tall />
          </motion.div>

          {/* Side projects */}
          {projects.slice(1).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Mobile "View All" */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 md:hidden flex justify-center"
        >
          <Link href="/projects" className="btn-luxury btn-outline-gold">
            <span>View All Projects</span>
          </Link>
        </motion.div>

        {/* Bottom counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-16 pt-8 flex items-center justify-between"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              color: 'var(--color-stone)',
              textTransform: 'uppercase',
            }}
          >
            47 Total Projects Completed
          </span>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: i === 0 ? '20px' : '6px',
                  height: '6px',
                  background: i === 0 ? 'var(--color-gold)' : 'rgba(255, 255, 255, 0.1)',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project, tall = false }: { project: typeof projects[0]; tall?: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={`/projects/${project.id}`}
      className="block group relative overflow-hidden"
      style={{
        height: tall ? 'clamp(420px, 70vh, 680px)' : 'clamp(260px, 35vh, 320px)',
        background: project.color,
      }}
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
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            to bottom,
            transparent 30%,
            rgba(0,0,0,0.3) 60%,
            rgba(0,0,0,0.9) 100%
          )`,
        }}
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0"
        style={{ background: 'rgba(8, 8, 8, 0.2)' }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Category badge */}
      <div className="absolute top-5 left-5">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '9px',
            fontWeight: 600,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(201, 168, 112, 0.9)',
            background: 'rgba(8, 8, 8, 0.5)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(201, 168, 112, 0.2)',
            padding: '5px 12px',
          }}
        >
          {project.category}
        </motion.span>
      </div>

      {/* Year */}
      <div className="absolute top-5 right-5">
        <span
          style={{
            fontFamily: 'var(--font-accent)',
            fontSize: '11px',
            color: 'rgba(168, 168, 168, 0.6)',
            letterSpacing: '0.1em',
          }}
        >
          {project.year}
        </span>
      </div>

      {/* Content bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
        <motion.div
          animate={{ y: hovered ? -6 : 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: tall ? 'clamp(1.5rem, 2.5vw, 2.2rem)' : 'clamp(1.2rem, 1.8vw, 1.6rem)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              color: 'var(--color-ivory)',
              lineHeight: 1.1,
              marginBottom: '6px',
            }}
          >
            {project.title}
          </h3>

          <div className="flex items-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ opacity: 0.5 }}>
              <circle cx="5" cy="4" r="2" stroke="#A8A8A8" strokeWidth="1"/>
              <path d="M5 10 C5 10 1 6.5 1 4a4 4 0 018 0c0 2.5-4 6-4 6z" stroke="#A8A8A8" strokeWidth="1" fill="none"/>
            </svg>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                color: 'rgba(168, 168, 168, 0.7)',
                letterSpacing: '0.03em',
              }}
            >
              {project.location}
            </span>
          </div>
        </motion.div>

        {/* Arrow reveal on hover */}
        <motion.div
          className="flex items-center gap-2 mt-3"
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
          transition={{ duration: 0.3 }}
        >
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
            }}
          >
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
