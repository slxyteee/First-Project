"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { journalArticles, formatDate } from "@/lib/utils"

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = journalArticles.find((a) => a.id === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian px-6">
        <div className="text-center">
          <h1 className="font-heading text-4xl text-ivory">Article Not Found</h1>
          <Link href="/journal" className="text-gold text-sm mt-4 inline-block font-body">
            &larr; Back to Journal
          </Link>
        </div>
      </div>
    )
  }

  const related = journalArticles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 2)

  return (
    <div className="bg-obsidian">
      <section className="relative h-[50vh] md:h-[60vh] flex items-end">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${article.image})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        <div className="relative z-10 w-full px-6 md:px-10 pb-10 md:pb-16 max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Link href="/journal" className="text-[10px] tracking-[0.2em] uppercase text-gold/60 hover:text-gold transition-colors duration-300 font-body inline-block mb-6">
              &larr; All Articles
            </Link>
            <span className="block text-xs tracking-[0.3em] uppercase text-gold/60 mb-4 font-body">
              {article.category}
            </span>
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-ivory leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 mt-4 text-sm text-ivory/40 font-body">
              <span>{article.author}</span>
              <span>·</span>
              <span>{formatDate(article.date)}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <article className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-[900px] mx-auto">
          <SectionReveal>
            <p className="text-lg md:text-xl text-ivory/60 leading-relaxed font-body font-light italic">
              {article.excerpt}
            </p>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <div className="mt-12 space-y-6 text-base md:text-lg text-ivory/50 leading-relaxed font-body">
              <p>
                This is a sample article content section. In a production environment, this would contain
                the full article body with rich formatting, images, and media. The article structure
                demonstrates the premium editorial layout that Obsidian Atelier&apos;s Journal section
                provides for sharing insights on architecture, design, sustainability, and craftsmanship.
              </p>
              <p>
                The Journal represents our commitment to advancing the discourse around luxury architecture.
                Each article is carefully crafted to provide meaningful perspectives on the art and science
                of creating extraordinary spaces.
              </p>
              <h2 className="font-heading text-2xl md:text-3xl text-ivory mt-10 mb-6">
                The Vision Behind the Work
              </h2>
              <p>
                At Obsidian Atelier, we believe that great architecture is a dialogue between vision
                and craft. Every project begins with questions that challenge conventions and expand
                possibilities. Our Journal is a space where we share these explorations.
              </p>
              <p>
                From technical innovations in sustainable materials to philosophical reflections on
                the nature of space and light, these articles offer a window into our creative process
                and the ideas that shape our work.
              </p>
            </div>
          </SectionReveal>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-20 md:py-28 px-6 md:px-10 bg-charcoal">
          <div className="max-w-[1440px] mx-auto">
            <SectionReveal>
              <h2 className="font-heading text-3xl md:text-5xl text-ivory">
                Related <span className="gold-text">Articles</span>
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {related.map((r, i) => (
                <SectionReveal key={r.id} delay={i * 0.1}>
                  <Link href={`/journal/${r.id}`} className="group block">
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${r.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] tracking-[0.2em] uppercase bg-obsidian/60 text-gold/80 px-3 py-1.5 rounded-sm font-body">
                          {r.category}
                        </span>
                      </div>
                    </div>
                    <div className="mt-5">
                      <div className="flex items-center gap-3 text-[10px] text-ivory/30 uppercase tracking-wider font-body">
                        <span>{formatDate(r.date)}</span>
                        <span>·</span>
                        <span>{r.readTime}</span>
                      </div>
                      <h3 className="font-heading text-xl text-ivory mt-3 group-hover:text-gold transition-colors duration-300">
                        {r.title}
                      </h3>
                    </div>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
