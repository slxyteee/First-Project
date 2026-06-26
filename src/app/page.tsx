"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { Hero } from "@/components/Hero"
import { SectionReveal } from "@/components/SectionReveal"
import { TextReveal } from "@/components/TextReveal"
import { MagneticButton } from "@/components/MagneticButton"
import { projects, awards, testimonials } from "@/lib/utils"

export default function Home() {
  return (
    <>
      <Hero />

      <FeaturedProjects />
      <Philosophy />
      <Capabilities />
      <AwardsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}

function FeaturedProjects() {
  const featured = projects.slice(0, 4)

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-obsidian">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Selected Works</span>
              <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-ivory mt-4 leading-tight">
                Featured<br />
                <span className="gold-text">Projects</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs tracking-[0.2em] uppercase text-ivory/50 hover:text-gold transition-colors duration-300 font-body shrink-0"
            >
              View All Projects &rarr;
            </Link>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featured.map((project, i) => (
            <SectionReveal key={project.id} delay={i * 0.1}>
              <Link href={`/projects/${project.id}`} className="group block">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase bg-obsidian/60 backdrop-blur-sm text-gold/80 px-3 py-1.5 rounded-sm font-body">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <h3 className="font-heading text-xl md:text-2xl text-ivory group-hover:text-gold transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-ivory/50 mt-2 font-body">{project.location}</p>
                  </div>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Philosophy() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const x = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"])

  return (
    <section ref={ref} className="py-24 md:py-36 px-6 md:px-10 bg-charcoal relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <SectionReveal>
            <div className="relative">
              <motion.div
                className="absolute -top-10 -left-10 w-40 h-40 border border-gold/5 rounded-full"
                style={{ x }}
              />
              <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Philosophy</span>
              <TextReveal
                as="h2"
                className="font-heading text-4xl md:text-5xl lg:text-6xl text-ivory mt-6 leading-tight"
              >
                Architecture as a Living Art Form
              </TextReveal>
              <div className="mt-10 space-y-6 text-ivory/50 leading-relaxed font-body">
                <p className="text-base md:text-lg">
                  We believe the greatest buildings are not designed — they are discovered. 
                  Each project begins as a dialogue between the land, the light, and the 
                  human spirit.
                </p>
                <p className="text-base md:text-lg">
                  Our approach transcends conventional architecture. We create environments 
                  that evolve, breathe, and inspire across generations. Every detail, from 
                  the curve of a staircase to the fall of natural light, is meticulously 
                  considered and artfully executed.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-8">
                <div className="text-center">
                  <span className="font-heading text-3xl md:text-4xl gold-text">40+</span>
                  <p className="text-xs text-ivory/30 mt-2 tracking-wide font-body">Countries</p>
                </div>
                <div className="text-center">
                  <span className="font-heading text-3xl md:text-4xl gold-text">200+</span>
                  <p className="text-xs text-ivory/30 mt-2 tracking-wide font-body">Projects</p>
                </div>
                <div className="text-center">
                  <span className="font-heading text-3xl md:text-4xl gold-text">98%</span>
                  <p className="text-xs text-ivory/30 mt-2 tracking-wide font-body">Referral Rate</p>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="relative">
              <div
                className="aspect-[3/4] bg-cover bg-center"
                style={{
                  backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=85)",
                }}
              />
              <div className="absolute -bottom-6 -left-6 w-1/2 aspect-square border border-gold/10" />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

function Capabilities() {
  const capabilities = [
    { title: "Architecture", desc: "Iconic structures that redefine skylines and create lasting legacies." },
    { title: "Interior Design", desc: "Immersive environments crafted with unparalleled attention to detail." },
    { title: "Urban Planning", desc: "Master-planned communities harmonizing luxury with stewardship." },
    { title: "Hospitality", desc: "World-class resorts delivering extraordinary experiences." },
    { title: "Aviation", desc: "Private terminals embodying sophistication and security." },
  ]

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-obsidian">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Capabilities</span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-ivory mt-4 leading-tight">
            Comprehensive<br />
            <span className="gold-text">Excellence</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/5 mt-16">
          {capabilities.map((cap, i) => (
            <SectionReveal key={cap.title} delay={i * 0.1}>
              <div className="bg-charcoal p-8 md:p-10 h-full group hover:bg-obsidian-50 transition-colors duration-500">
                <span className="text-gold/30 font-heading text-5xl md:text-6xl block mb-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-xl md:text-2xl text-ivory group-hover:text-gold transition-colors duration-300">
                  {cap.title}
                </h3>
                <p className="text-sm text-ivory/40 mt-4 leading-relaxed font-body">
                  {cap.desc}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="mt-12 text-center">
            <MagneticButton href="/services">
              <span className="inline-block px-10 py-4 border border-gold/30 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 font-body">
                Explore All Services
              </span>
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

function AwardsSection() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-charcoal">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Recognition</span>
            <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-ivory mt-4 leading-tight">
              Awards &<br />
              <span className="gold-text">Accolades</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, i) => (
            <SectionReveal key={award.title + award.year} delay={i * 0.08}>
              <div className="border border-gold/5 p-6 md:p-8 group hover:border-gold/15 transition-all duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-gold/40 font-heading text-sm">{award.year}</span>
                  <div className="h-px flex-1 bg-gold/10" />
                </div>
                <h3 className="font-heading text-lg text-ivory group-hover:text-gold transition-colors duration-300">
                  {award.title}
                </h3>
                <p className="text-sm text-ivory/40 mt-2 font-body">{award.category}</p>
                <p className="text-xs text-gold/40 mt-3 tracking-wide uppercase font-body">
                  {award.project}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-obsidian">
      <div className="max-w-[1440px] mx-auto">
        <SectionReveal>
          <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Testimonials</span>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-ivory mt-4 leading-tight">
            Trusted by the<br />
            <span className="gold-text">Discerning</span>
          </h2>
        </SectionReveal>

        <div className="mt-16 md:mt-20 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <SectionReveal key={i} delay={i * 0.12}>
                <motion.div
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`p-8 md:p-10 border transition-all duration-500 cursor-pointer ${
                    activeIndex === i
                      ? "border-gold/30 bg-gold/[0.02]"
                      : "border-gold/5 hover:border-gold/15"
                  }`}
                >
                  <span className="font-heading text-6xl text-gold/10 leading-none block">&ldquo;</span>
                  <p className="text-base md:text-lg text-ivory/70 leading-relaxed mt-2 font-body font-light italic">
                    {t.quote}
                  </p>
                  <div className="mt-8 pt-6 border-t border-gold/5">
                    <p className="font-heading text-base text-ivory">{t.name}</p>
                    <p className="text-xs text-ivory/30 mt-1 font-body">{t.title}</p>
                    <p className="text-[10px] text-gold/40 mt-2 tracking-wide uppercase font-body">
                      {t.project}
                    </p>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: "", email: "", project: "", message: "" })
      }, 4000)
    }
  }

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-charcoal relative">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Connect</span>
            <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-ivory mt-4 leading-tight">
              Begin Your<br />
              <span className="gold-text">Journey</span>
            </h2>
            <p className="text-base md:text-lg text-ivory/50 mt-8 leading-relaxed font-body">
              Every extraordinary project begins with a conversation. 
              We invite you to share your vision with us.
            </p>
            <div className="mt-12 space-y-6">
              {[
                { label: "Email", value: "enquire@obsidianatelier.com" },
                { label: "Phone", value: "+41 22 555 0198" },
                { label: "Studio", value: "Geneva · London · Dubai · Singapore" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-gold/40 w-20 shrink-0 font-body">
                    {item.label}
                  </span>
                  <span className="text-sm text-ivory/60 font-body">{item.value}</span>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full border border-gold/10 p-12 text-center"
              >
                <span className="font-heading text-6xl text-gold/20 block">&ldquo;</span>
                <p className="text-xl text-gold/80 font-heading mt-4">
                  Thank you for your inquiry.
                </p>
                <p className="text-sm text-ivory/40 mt-4 font-body">
                  Our team will respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-transparent border-b border-gold/10 pb-4 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/40 transition-colors duration-300 font-body"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-transparent border-b border-gold/10 pb-4 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/40 transition-colors duration-300 font-body"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Project Type"
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    className="w-full bg-transparent border-b border-gold/10 pb-4 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/40 transition-colors duration-300 font-body"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Tell us about your vision"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full bg-transparent border-b border-gold/10 pb-4 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/40 transition-colors duration-300 resize-none font-body"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 border border-gold text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 font-body"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}
