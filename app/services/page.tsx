'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const services = [
  {
    id: 'architecture',
    number: '01',
    title: 'Private Architecture',
    tagline: 'Structures that redefine what is possible',
    description: 'Our architectural practice is founded on the belief that every great project is an act of transformation — of a site, a programme, and ultimately of human experience. We work only with clients who share this conviction.',
    longDesc: 'We do not build to satisfy briefs. We build to exceed them. Our integrated team of architects, engineers, and specialists works under the direction of a principal architect who maintains personal involvement throughout every project, from initial concept to final completion.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    deliverables: [
      'Site analysis and master planning',
      'Concept design and architectural vision',
      'Technical design and engineering coordination',
      'Planning and permit navigation',
      'Full project direction and oversight',
      'Completion and commissioning',
    ],
    projects: ['Atlas Island Residence', 'Cerulean Tower', 'Obsidian Ridge Estate'],
  },
  {
    id: 'interior',
    number: '02',
    title: 'Interior Design',
    tagline: 'Environments crafted for the extraordinary life',
    description: 'Interior design at Obsidian Atelier is not a separate discipline from architecture — it is an extension of the same fundamental enquiry into how human beings inhabit space. Every surface, material, and object is considered as part of a unified whole.',
    longDesc: 'We commission bespoke furniture, collaborate with the world\'s finest craftspeople, and source materials from every corner of the globe in pursuit of the singular environment each project demands.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faefa1?auto=format&fit=crop&w=1400&q=85',
    deliverables: [
      'Spatial planning and flow',
      'Material and finish specification',
      'Bespoke furniture commissioning',
      'Lighting design',
      'Art and object curation',
      'FF&E procurement',
    ],
    projects: ['Whitmore Family Estate', 'Cerulean Tower Penthouse'],
  },
  {
    id: 'hospitality',
    number: '03',
    title: 'Luxury Hospitality',
    tagline: 'Places where the world dissolves',
    description: 'Our hospitality projects are designed around a single ambition: to create places so extraordinary that guests completely forget the rest of the world exists. We have designed resorts and retreats that consistently achieve the highest ratings in the global hospitality industry.',
    longDesc: 'We understand the complex operational requirements of world-class hospitality and design spaces that work as beautifully for the team that operates them as for the guests who inhabit them.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=85',
    deliverables: [
      'Resort and retreat master planning',
      'Guest experience design',
      'Spa and wellness facilities',
      'F&B environment design',
      'Brand architecture and identity',
      'Operational flow analysis',
    ],
    projects: ['Aurora Mountain Resort', 'The Sanctuary Resort Bali'],
  },
  {
    id: 'urban',
    number: '04',
    title: 'Urban Planning',
    tagline: 'Cities shaped with purpose',
    description: 'From cultural campuses to entire districts, our urban planning practice brings the same commitment to excellence that defines our architectural work to the larger scale of the city and the public realm.',
    longDesc: 'We believe that great urban design is not merely a technical exercise in traffic flow and zoning, but a profound opportunity to shape how communities live, gather, and find meaning in the shared spaces of the city.',
    image: 'https://images.unsplash.com/photo-1486325252454-65f49b427b7e?auto=format&fit=crop&w=1400&q=85',
    deliverables: [
      'District master planning',
      'Cultural institution design',
      'Mixed-use development',
      'Public space design',
      'Infrastructure planning',
      'Stakeholder consultation',
    ],
    projects: ['Kyoto Cultural Embassy', 'Meridian City Quarter'],
  },
  {
    id: 'aviation',
    number: '05',
    title: 'Aviation Infrastructure',
    tagline: 'The first and last impression of luxury',
    description: 'Private aviation facilities are the gateway to the world for our clients. We design terminals, hangars, and compounds that reflect the standards of those who occupy them — completing the luxury journey from first to last touchpoint.',
    longDesc: 'Our aviation projects bring together architecture, interior design, and operational expertise to create facilities that are as comfortable and elegant as the finest private residences.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=85',
    deliverables: [
      'Terminal and FBO design',
      'Hangar architecture',
      'VIP lounges and suites',
      'Ground operations facilities',
      'Security and access design',
      'Landscape and apron design',
    ],
    projects: ['Meridian Private Terminal Geneva'],
  },
]

export default function ServicesPage() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })
  const [activeService, setActiveService] = useState<string | null>(null)

  return (
    <div className="bg-obsidian min-h-screen" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div ref={headerRef} className="container-luxury pt-20 pb-16" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-6 bg-gold" />
          <span className="section-label">What We Do</span>
        </motion.div>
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
          Our<br />
          <em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Services</em>
        </motion.h1>
      </div>

      {/* Services list */}
      <div className="container-luxury py-12">
        {services.map((service, i) => (
          <ServiceBlock key={service.id} service={service} index={i} />
        ))}
      </div>

      {/* CTA */}
      <div className="container-luxury py-16 lg:py-24 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 4rem)',
          fontWeight: 400,
          letterSpacing: '-0.03em',
          color: 'var(--color-ivory)',
          marginBottom: '1.5rem',
        }}>
          Ready to begin?
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'var(--color-stone)', maxWidth: '380px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontWeight: 300 }}>
          Every project begins with a conversation about your vision.
          We invite you to speak with our principal architects.
        </p>
        <Link href="/contact" className="btn-luxury btn-gold inline-flex">
          <span>Begin Inquiry</span>
        </Link>
      </div>
    </div>
  )
}

function ServiceBlock({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5% 0px' })
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      ref={ref}
      id={service.id}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="py-12 lg:py-16"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left */}
        <div>
          <div className="flex items-center gap-4 mb-5">
            <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(201,168,112,0.5)' }}>
              {service.number}
            </span>
            <div className="h-px flex-1 max-w-[30px]" style={{ background: 'rgba(255,255,255,0.1)' }} />
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.8rem, 3vw, 3rem)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            color: 'var(--color-ivory)',
            marginBottom: '0.5rem',
            lineHeight: 1.05,
          }}>
            {service.title}
          </h2>

          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(0.9rem, 1.3vw, 1.1rem)', fontStyle: 'italic', color: 'rgba(201,168,112,0.65)', marginBottom: '1.5rem' }}>
            {service.tagline}
          </p>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.8, color: 'rgba(168,168,168,0.7)', fontWeight: 300, marginBottom: '1rem' }}>
            {service.description}
          </p>

          {expanded && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.8, color: 'rgba(168,168,168,0.6)', fontWeight: 300 }}
            >
              {service.longDesc}
            </motion.p>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              marginTop: '1rem',
              background: 'none',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            {expanded ? 'Read less' : 'Read more'}
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Right */}
        <div className="flex flex-col gap-6">
          {/* Image */}
          <div className="relative overflow-hidden img-zoom" style={{ height: '240px' }}>
            <Image src={service.image} alt={service.title} fill className="object-cover" sizes="50vw" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 60%, rgba(8,8,8,0.7) 100%)' }} />
          </div>

          {/* Deliverables */}
          <div className="grid grid-cols-2 gap-2">
            {service.deliverables.map((item) => (
              <div key={item} className="flex items-start gap-2">
                <div className="w-1 h-1 rounded-full mt-[7px]" style={{ background: 'var(--color-gold)', opacity: 0.5, flexShrink: 0 }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: 'rgba(168,168,168,0.6)', lineHeight: 1.6 }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
