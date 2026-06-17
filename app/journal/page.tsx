'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const articles = [
  {
    id: 'materiality-obsidian',
    title: 'The Enduring Language of Stone: Material Honesty in the 21st Century',
    category: 'Design Thinking',
    date: 'November 2023',
    readTime: '12 min',
    excerpt: 'In an age of synthetic materials and digital fabrication, we examine why the great natural stones — basalt, limestone, quartzite — remain the supreme expression of architectural permanence.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=85',
    featured: true,
  },
  {
    id: 'private-island-design',
    title: 'Designing the Autonomous World: Principles of Private Island Architecture',
    category: 'Projects',
    date: 'October 2023',
    readTime: '9 min',
    excerpt: 'A private island is not merely a remote residence — it is a complete world. We explore the unique design challenges and extraordinary freedoms of creating architecture for total isolation.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    id: 'light-architecture',
    title: 'Light as the First Material: How Natural Light Defines Space',
    category: 'Design Thinking',
    date: 'September 2023',
    readTime: '8 min',
    excerpt: 'Before stone, before steel, before glass — there is light. We explore our philosophy of working with natural light as the primary architectural material.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    id: 'luxury-hospitality-future',
    title: 'The Future of Luxury Hospitality: Designing for the Ultra-Discerning',
    category: 'Hospitality',
    date: 'August 2023',
    readTime: '10 min',
    excerpt: 'As the definition of luxury continues to evolve beyond mere opulence, we examine what truly exceptional hospitality environments look and feel like today.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    id: 'vertical-living',
    title: 'The Art of Living Vertically: Designing the Ultra-Luxury Tower',
    category: 'Projects',
    date: 'July 2023',
    readTime: '7 min',
    excerpt: 'What distinguishes an ultra-luxury supertower from mere height? We examine the design principles that transform vertical real estate into genuine architectural achievement.',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
  {
    id: 'architecture-silence',
    title: 'Architecture of Silence: Designing for the Contemplative Mind',
    category: 'Design Thinking',
    date: 'June 2023',
    readTime: '11 min',
    excerpt: 'In our over-stimulated world, the most profound architectural experience is increasingly the experience of silence. We explore how architecture can protect and cultivate interior stillness.',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=85',
    featured: false,
  },
]

const categories = ['All', 'Design Thinking', 'Projects', 'Hospitality', 'Process']

export default function JournalPage() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true })
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = articles.filter(a => {
    const catMatch = activeCategory === 'All' || a.category === activeCategory
    const searchMatch = !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase()) || a.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return catMatch && searchMatch
  })

  const featured = filtered.find(a => a.featured)
  const rest = filtered.filter(a => !a.featured)

  return (
    <div className="bg-obsidian min-h-screen" style={{ paddingTop: 'var(--nav-height)' }}>
      {/* Header */}
      <div ref={headerRef} className="container-luxury pt-20 pb-12" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="flex items-center gap-4 mb-6">
          <div className="h-px w-6 bg-gold" />
          <span className="section-label">Ideas & Perspectives</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 0.95, color: 'var(--color-ivory)' }}
          >
            The<br /><em style={{ color: 'rgba(201, 168, 112, 0.85)' }}>Journal</em>
          </motion.h1>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--color-ivory)',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                padding: '10px 40px 10px 16px',
                width: '260px',
                outline: 'none',
                letterSpacing: '0.02em',
              }}
              onFocus={(e) => { e.target.style.borderColor = 'rgba(201,168,112,0.4)' }}
              onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)' }}
            />
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="absolute right-3 top-1/2 -translate-y-1/2" style={{ opacity: 0.3 }}>
              <circle cx="6" cy="6" r="5" stroke="#F2EDE4" strokeWidth="1"/>
              <path d="M10 10l3 3" stroke="#F2EDE4" strokeWidth="1" strokeLinecap="round"/>
            </svg>
          </motion.div>
        </div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-2 mt-8"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '7px 14px',
                border: '1px solid',
                borderColor: activeCategory === cat ? 'rgba(201,168,112,0.6)' : 'rgba(255,255,255,0.08)',
                color: activeCategory === cat ? 'var(--color-gold-light)' : 'var(--color-stone)',
                background: activeCategory === cat ? 'rgba(201,168,112,0.07)' : 'transparent',
                transition: 'all 0.3s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      <div className="container-luxury py-12 lg:py-16">
        {/* Featured article */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <Link href={`/journal/${featured.id}`} className="group block" data-cursor="view">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="relative overflow-hidden img-zoom" style={{ height: '400px' }}>
                  <Image src={featured.image} alt={featured.title} fill className="object-cover" sizes="50vw" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.6) 100%)' }} />
                  <div className="absolute top-4 left-4">
                    <span style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,168,112,0.9)', background: 'rgba(8,8,8,0.6)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,168,112,0.2)', padding: '4px 10px' }}>
                      Featured
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '12px' }}>
                    {featured.category}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 2.5vw, 2.5rem)', fontWeight: 400, letterSpacing: '-0.02em', color: 'var(--color-ivory)', lineHeight: 1.15, marginBottom: '1rem' }} className="group-hover:text-gold-light transition-colors duration-300">
                    {featured.title}
                  </h2>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.75, color: 'rgba(168,168,168,0.65)', fontWeight: 300, marginBottom: '1.5rem' }}>
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'var(--color-stone)', letterSpacing: '0.1em' }}>{featured.date}</span>
                    <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '10px' }}>·</span>
                    <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'var(--color-stone)', letterSpacing: '0.1em' }}>{featured.readTime} read</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Divider */}
        {featured && rest.length > 0 && (
          <div className="mb-12 h-px" style={{ background: 'rgba(255,255,255,0.05)' }} />
        )}

        {/* Article grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {rest.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
            >
              <ArticleCard article={article} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-stone)', fontSize: '15px' }}>
              No articles found.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ArticleCard({ article }: { article: typeof articles[0] }) {
  return (
    <Link href={`/journal/${article.id}`} className="group block" data-cursor="view">
      <div className="relative overflow-hidden img-zoom mb-4" style={{ height: '240px' }}>
        <Image src={article.image} alt={article.title} fill className="object-cover" sizes="33vw" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(8,8,8,0.75) 100%)' }} />
      </div>
      <div style={{ fontFamily: 'var(--font-accent)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '8px' }}>
        {article.category}
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 1.5vw, 1.35rem)', fontWeight: 400, letterSpacing: '-0.01em', color: 'rgba(242,237,228,0.85)', lineHeight: 1.2, marginBottom: '10px', transition: 'color 0.3s ease' }} className="group-hover:text-ivory">
        {article.title}
      </h3>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.7, color: 'rgba(168,168,168,0.55)', fontWeight: 300, marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {article.excerpt}
      </p>
      <div className="flex items-center gap-3">
        <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'rgba(107,107,107,0.8)', letterSpacing: '0.1em' }}>{article.date}</span>
        <span style={{ color: 'rgba(255,255,255,0.1)' }}>·</span>
        <span style={{ fontFamily: 'var(--font-accent)', fontSize: '10px', color: 'rgba(107,107,107,0.8)', letterSpacing: '0.1em' }}>{article.readTime}</span>
      </div>
    </Link>
  )
}
