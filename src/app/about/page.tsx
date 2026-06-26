"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { team } from "@/lib/utils"

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">The Studio</span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-ivory mt-4 leading-tight">
              Crafting<br />
              <span className="gold-text">Legacies</span>
            </h1>
          </SectionReveal>
        </div>
      </section>

      <StorySection />
      <ProcessSection />
      <TeamSection />
      <ValuesSection />
    </>
  )
}

function StorySection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section ref={ref} className="py-20 md:py-28 px-6 md:px-10 bg-obsidian relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <SectionReveal>
            <div>
              <h2 className="font-heading text-3xl md:text-5xl text-ivory leading-tight">
                Founded in 1998 with a single belief: that architecture can elevate the human spirit.
              </h2>
              <div className="mt-10 space-y-6 text-ivory/50 leading-relaxed font-body">
                <p>
                  Obsidian Atelier was born from the vision of Adrian Delacroix, who believed 
                  that true luxury lies not in opulence, but in the purity of design. From our 
                  first project — a private residence carved into the cliffs of Capri — we have 
                  pursued an uncompromising standard of excellence.
                </p>
                <p>
                  Today, with studios in Geneva, London, Dubai, and Singapore, we serve a 
                  global clientele of visionary individuals and organizations who demand 
                  nothing less than extraordinary.
                </p>
                <p>
                  Our portfolio spans six continents and includes some of the most ambitious 
                  private and public developments of our time. Each project is a testament 
                  to our belief that the best work emerges from the deepest understanding.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <motion.div
              className="aspect-[3/4] bg-cover bg-center relative"
              style={{
                backgroundImage: "url(https://images.unsplash.com/photo-1451976426598-a7593bd6d0b2?w=800&q=85)",
                y,
              }}
            >
              <div className="absolute -bottom-4 -right-4 w-1/3 aspect-square border border-gold/10" />
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-ivory/5 pointer-events-none" />
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    { step: "01", title: "Discovery", desc: "Deep immersion into your vision, site, and aspirations." },
    { step: "02", title: "Concept", desc: "Bold creative direction that pushes boundaries." },
    { step: "03", title: "Refinement", desc: "Meticulous development of every detail and system." },
    { step: "04", title: "Execution", desc: "Flawless delivery through master craftsmanship." },
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-10 bg-charcoal">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Process</span>
          <h2 className="font-heading text-4xl md:text-6xl text-ivory mt-4 leading-tight">
            How We<br />
            <span className="gold-text">Create</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/5 mt-16">
          {steps.map((s, i) => (
            <SectionReveal key={s.step} delay={i * 0.1}>
              <div className="bg-obsidian p-8 md:p-10 h-full group hover:bg-obsidian-50 transition-colors duration-500">
                <span className="text-gold/20 font-heading text-5xl block mb-6">{s.step}</span>
                <h3 className="font-heading text-xl text-ivory group-hover:text-gold transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-sm text-ivory/40 mt-4 leading-relaxed font-body">{s.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10 bg-obsidian">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Leadership</span>
          <h2 className="font-heading text-4xl md:text-6xl text-ivory mt-4 leading-tight">
            The <span className="gold-text">Team</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {team.map((member, i) => (
            <SectionReveal key={member.name} delay={i * 0.1}>
              <div className="group">
                <div className="relative overflow-hidden aspect-[3/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${member.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="mt-5">
                  <h3 className="font-heading text-lg text-ivory group-hover:text-gold transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-xs tracking-[0.15em] uppercase text-gold/50 mt-1 font-body">
                    {member.role}
                  </p>
                  <p className="text-sm text-ivory/30 mt-3 leading-relaxed font-body">
                    {member.bio}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
  const values = [
    { title: "Excellence", desc: "Uncompromising standards in every detail, every material, every decision." },
    { title: "Integrity", desc: "Honest design that respects its context, its purpose, and its inhabitants." },
    { title: "Innovation", desc: "Pushing the boundaries of what is possible through research and creativity." },
    { title: "Stewardship", desc: "Creating enduring beauty that honors the environment and future generations." },
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-10 bg-charcoal">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Principles</span>
          <h2 className="font-heading text-4xl md:text-6xl text-ivory mt-4 leading-tight">
            Our<br />
            <span className="gold-text">Values</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {values.map((v, i) => (
            <SectionReveal key={v.title} delay={i * 0.1}>
              <div className="border border-gold/5 p-8 md:p-10 group hover:border-gold/15 transition-all duration-500 h-full">
                <span className="text-gold/30 font-heading text-6xl block mb-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-2xl text-ivory group-hover:text-gold transition-colors duration-300">
                  {v.title}
                </h3>
                <p className="text-sm text-ivory/40 mt-4 leading-relaxed font-body">{v.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
