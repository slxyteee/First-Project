'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const articles: Record<string, {
  title: string
  category: string
  date: string
  readTime: string
  author: string
  authorTitle: string
  image: string
  content: string[]
  relatedTitle: string
}> = {
  'materiality-obsidian': {
    title: 'The Enduring Language of Stone: Material Honesty in the 21st Century',
    category: 'Design Thinking',
    date: 'November 2023',
    readTime: '12 min',
    author: 'Alistair Voss',
    authorTitle: 'Founding Principal',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=2400&q=90',
    content: [
      'In an age defined by digital fabrication, synthetic materials, and an obsession with novelty, the great natural stones — basalt, limestone, quartzite, travertine — represent something that no algorithm can replicate: the compression of geological time into something you can touch.',
      'At Obsidian Atelier, we have always believed that material honesty is not merely an aesthetic preference, but a fundamental ethical position. When we select a material, we are making an implicit promise to those who will inhabit the space we create: this is what this is. There is no pretense, no deception, no surface mimicking something it is not.',
      'The great modern masters understood this. Mies van der Rohe\'s Barcelona Pavilion derives its power not from formal complexity but from the absolute integrity of its onyx and marble — every vein, every variation, every imperfection celebrated rather than concealed. Louis Kahn\'s use of travertine at the Kimbell Art Museum treats the material as a geological collaborator, allowing the stone\'s natural qualities to determine the quality of light it reflects.',
      'Contemporary practice has largely abandoned this discipline. The widespread adoption of engineered stone, high-pressure laminate, and digital surface printing has created an architecture of simulacra — spaces that look like something they are not. This is not merely aesthetically unsatisfying; it is psychologically corrosive. When we inhabit spaces built on material dishonesty, we sense it, even if we cannot articulate what we sense.',
      'Our practice has taken a different path. For the Atlas Island Residence, we spent eighteen months sourcing basalt from a single quarry in Iceland, working with the quarry to develop a new cutting technique that revealed the stone\'s internal crystalline structure. The result is a material language unique to that project, impossible to reproduce, and deeply rooted in geological reality.',
      'This is the enduring power of stone. Unlike synthetic materials that degrade uniformly, stone deepens over time. It accumulates the evidence of use. It develops a patina that synthetic surfaces can never achieve. It becomes, over decades, part of the life of the building and the people who inhabit it.',
      'The cost — financial and logistical — of working with premium natural stone is significant. But we consider it non-negotiable. The choice between a material that will look exactly the same in fifty years and one that will be more beautiful is, for us, no choice at all.',
    ],
    relatedTitle: 'Designing the Autonomous World: Principles of Private Island Architecture',
  },
  'private-island-design': {
    title: 'Designing the Autonomous World: Principles of Private Island Architecture',
    category: 'Projects',
    date: 'October 2023',
    readTime: '9 min',
    author: 'Mei Lin Kovač',
    authorTitle: 'Design Director',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=90',
    content: [
      'A private island is not merely a remote residence. It is a complete world — a world in which every element, from the quality of the light to the sound of the wind, becomes the responsibility of the architect.',
      'The commission for Atlas Island, a 40-acre atoll in the Indian Ocean, forced us to think about architecture in a fundamentally different way. There was no urban context to respond to, no streetscape to consider, no infrastructure to connect to. There was only the island, the ocean, the light, and the wind.',
      'This apparent absence of constraint was, paradoxically, the most demanding design condition we have ever encountered. When everything is possible, the discipline required to make coherent choices is immense. Every decision — the orientation of a pavilion, the width of a walkway, the height of a wall — had to be derived entirely from the natural conditions of the site and the life the client wished to live within it.',
      'We began by spending three months on the island before drawing a single line. We mapped the movement of the sun across every season, the prevailing winds, the patterns of rainfall, the behavior of the surrounding reef at different states of tide. We documented the sounds of the island — the particular quality of silence that settles over it on windless evenings, the complex acoustic environment created by the reef.',
      'From this immersive site analysis emerged the fundamental organizing principle of the project: that each pavilion should frame a specific, singular experience of the natural environment. One pavilion for the experience of sunrise over the reef. Another for the experience of the prevailing afternoon wind. A third for the quality of evening light on the western lagoon.',
      'The architecture that resulted is, in many ways, the least architecturally assertive work we have produced. The pavilions are deliberately understated, their materials and forms calibrated to complement rather than compete with the extraordinary environment they inhabit. The goal was always for the first impression upon arrival to be of the island itself, not of the buildings.',
    ],
    relatedTitle: 'The Enduring Language of Stone: Material Honesty in the 21st Century',
  },
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles[params.slug]
  if (!article) notFound()

  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <div ref={heroRef} className="relative h-[70vh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={article.image} alt={article.title} fill className="object-cover" priority />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, transparent 40%, rgba(8,8,8,0.95) 100%)' }} />
        </motion.div>

        {/* Back */}
        <div className="absolute top-24 left-0 right-0">
          <div className="container-luxury">
            <Link href="/journal" className="inline-flex items-center gap-3" style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,168,168,0.6)' }}>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M15 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/></svg>
              Journal
            </Link>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 container-luxury pb-14"
          style={{ opacity: heroOpacity }}
        >
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <div className="flex items-center gap-3 mb-4">
              <span style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,168,112,0.9)', background: 'rgba(8,8,8,0.55)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,168,112,0.2)', padding: '4px 10px' }}>
                {article.category}
              </span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 4rem)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--color-ivory)', maxWidth: '760px' }}>
              {article.title}
            </h1>
          </motion.div>
        </motion.div>
      </div>

      {/* Article meta */}
      <div className="container-luxury py-8" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '3px' }}>Author</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-ivory)', fontWeight: 500 }}>{article.author}</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: 'var(--color-stone)' }}>{article.authorTitle}</div>
          </div>
          <div className="h-8 w-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '3px' }}>Published</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-stone)' }}>{article.date}</div>
          </div>
          <div className="h-8 w-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <div>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '3px' }}>Read Time</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'var(--color-stone)' }}>{article.readTime}</div>
          </div>
        </div>
      </div>

      {/* Article body */}
      <div className="container-luxury py-14 lg:py-20">
        <div className="max-w-2xl mx-auto">
          {article.content.map((paragraph, i) => (
            <p
              key={i}
              style={{
                fontFamily: i === 0 ? 'var(--font-display)' : 'var(--font-body)',
                fontSize: i === 0 ? 'clamp(1.1rem, 1.8vw, 1.3rem)' : '15px',
                fontStyle: i === 0 ? 'italic' : 'normal',
                lineHeight: i === 0 ? 1.6 : 1.85,
                color: i === 0 ? 'rgba(242,237,228,0.8)' : 'rgba(168,168,168,0.75)',
                fontWeight: 300,
                marginBottom: '1.75rem',
                letterSpacing: i === 0 ? '-0.01em' : '0',
              }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Next article */}
      <div className="container-luxury py-12" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center justify-between">
          <Link href="/journal" className="flex items-center gap-3" style={{ fontFamily: 'var(--font-accent)', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(168,168,168,0.5)' }}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M15 6H1M6 1L1 6l5 5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/></svg>
            All Articles
          </Link>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(168,168,168,0.5)', fontStyle: 'italic', maxWidth: '300px', textAlign: 'right' }}>
            "{article.relatedTitle}"
          </div>
        </div>
      </div>
    </div>
  )
}
