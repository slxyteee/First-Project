"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { journalArticles, journalCategories, formatDate } from "@/lib/utils"

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = journalArticles.filter((article) => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Journal</span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-ivory mt-4 leading-tight">
              Insights &<br />
              <span className="gold-text">Ideas</span>
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mt-12">
              <div className="flex flex-wrap gap-3">
                {journalCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-300 font-body ${
                      activeCategory === cat
                        ? "bg-gold text-obsidian"
                        : "border border-gold/10 text-ivory/50 hover:border-gold/30 hover:text-ivory"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full md:w-64 bg-transparent border border-gold/10 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/40 transition-colors duration-300 font-body"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchQuery}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                >
                  <Link href={`/journal/${article.id}`} className="group block">
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${article.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] tracking-[0.2em] uppercase bg-obsidian/60 text-gold/80 px-3 py-1.5 rounded-sm font-body">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="mt-5">
                      <div className="flex items-center gap-3 text-[10px] text-ivory/30 uppercase tracking-wider font-body">
                        <span>{formatDate(article.date)}</span>
                        <span>·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-heading text-xl text-ivory mt-3 group-hover:text-gold transition-colors duration-300">
                        {article.title}
                      </h2>
                      <p className="text-sm text-ivory/40 mt-3 leading-relaxed line-clamp-2 font-body">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-2 mt-4">
                        <span className="text-[10px] tracking-[0.1em] uppercase text-gold/50 font-body">
                          Read More
                        </span>
                        <span className="text-gold/30 group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-ivory/30 font-body">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
