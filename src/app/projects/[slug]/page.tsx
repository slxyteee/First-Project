"use client"

import { useParams } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { projects } from "@/lib/utils"

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.id === slug)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian px-6">
        <div className="text-center">
          <h1 className="font-heading text-4xl text-ivory">Project Not Found</h1>
          <Link href="/projects" className="text-gold text-sm mt-4 inline-block font-body">
            &larr; Back to Projects
          </Link>
        </div>
      </div>
    )
  }

  const related = projects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 2)

  return (
    <div className="bg-obsidian">
      <section className="relative h-[70vh] md:h-[80vh] flex items-end">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        <div className="relative z-10 w-full px-6 md:px-10 pb-12 md:pb-20 max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Link href="/projects" className="text-[10px] tracking-[0.2em] uppercase text-gold/60 hover:text-gold transition-colors duration-300 font-body inline-block mb-6">
              &larr; All Projects
            </Link>
            <span className="block text-xs tracking-[0.3em] uppercase text-gold/60 mb-4 font-body">
              {project.category}
            </span>
            <h1 className="font-heading text-4xl md:text-7xl lg:text-8xl text-ivory leading-tight">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-6 mt-6">
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Location</span>
                <p className="text-sm text-ivory/70 mt-1 font-body">{project.location}</p>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Status</span>
                <p className="text-sm text-ivory/70 mt-1 font-body">{project.status}</p>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Year</span>
                <p className="text-sm text-ivory/70 mt-1 font-body">{project.year}</p>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Architect</span>
                <p className="text-sm text-ivory/70 mt-1 font-body">{project.architect}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 md:px-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <SectionReveal>
                <h2 className="font-heading text-3xl md:text-4xl text-ivory">Vision</h2>
                <p className="text-base md:text-lg text-ivory/60 mt-6 leading-relaxed font-body">
                  {project.description}
                </p>
                <p className="text-base md:text-lg text-ivory/40 mt-4 leading-relaxed font-body">
                  Every project at Obsidian Atelier begins with an intimate understanding of our client&apos;s 
                  vision, the land&apos;s character, and the cultural context. We believe in creating spaces 
                  that transcend their function to become works of art.
                </p>
              </SectionReveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <SectionReveal delay={0.2}>
                <div className="border border-gold/5 p-8 space-y-6">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Client</span>
                    <p className="text-sm text-ivory/70 mt-1 font-body">Private</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Scope</span>
                    <p className="text-sm text-ivory/70 mt-1 font-body">Full Architecture & Interiors</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Size</span>
                    <p className="text-sm text-ivory/70 mt-1 font-body">Confidential</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 font-body">Sustainability</span>
                    <p className="text-sm text-ivory/70 mt-1 font-body">Net-Positive Certified</p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-20 md:py-28 px-6 md:px-10 bg-charcoal">
          <div className="max-w-[1440px] mx-auto">
            <SectionReveal>
              <h2 className="font-heading text-3xl md:text-5xl text-ivory">
                Related <span className="gold-text">Projects</span>
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {related.map((r, i) => (
                <SectionReveal key={r.id} delay={i * 0.1}>
                  <Link href={`/projects/${r.id}`} className="group block">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${r.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="font-heading text-xl text-ivory group-hover:text-gold transition-colors duration-300">
                          {r.title}
                        </h3>
                        <p className="text-sm text-ivory/40 mt-1 font-body">{r.location}</p>
                      </div>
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
