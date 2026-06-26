"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { MagneticButton } from "@/components/MagneticButton"
import { projects, projectCategories } from "@/lib/utils"

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory)

  return (
    <>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Portfolio</span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-ivory mt-4 leading-tight">
              Our<br />
              <span className="gold-text">Projects</span>
            </h1>
            <p className="text-base md:text-lg text-ivory/50 mt-6 max-w-xl font-body">
              A curated selection of our most extraordinary work across the globe.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="flex flex-wrap gap-3 mt-12">
              {projectCategories.map((cat) => (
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
          </SectionReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <Link href={`/projects/${project.id}`} className="group block">
                    <div className="relative overflow-hidden aspect-[16/10]">
                      <motion.div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${project.image})` }}
                        animate={{ scale: hoveredId === project.id ? 1.05 : 1 }}
                        transition={{ duration: 0.7 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
                      <div className="absolute top-5 left-5">
                        <span className="text-[10px] tracking-[0.2em] uppercase bg-obsidian/60 backdrop-blur-sm text-gold/80 px-3 py-1.5 rounded-sm font-body">
                          {project.category}
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                        <h2 className="font-heading text-2xl md:text-3xl text-ivory group-hover:text-gold transition-colors duration-300">
                          {project.title}
                        </h2>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-ivory/40 font-body">{project.location}</span>
                          <span className="text-[10px] text-gold/40 uppercase tracking-wide font-body">{project.status}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-ivory/30 mt-4 leading-relaxed line-clamp-2 font-body">
                      {project.description}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-ivory/30 font-body">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
