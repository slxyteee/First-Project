"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MagneticButton } from "@/components/MagneticButton"
import { SectionReveal } from "@/components/SectionReveal"
import { services } from "@/lib/utils"

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0)

  return (
    <>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Expertise</span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-ivory mt-4 leading-tight">
              Our<br />
              <span className="gold-text">Services</span>
            </h1>
            <p className="text-base md:text-lg text-ivory/50 mt-6 max-w-xl font-body">
              Comprehensive design and architecture capabilities spanning every discipline of luxury development.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-2">
              {services.map((service, i) => (
                <SectionReveal key={service.title} delay={i * 0.08}>
                  <button
                    onClick={() => setActiveService(i)}
                    className={`w-full text-left py-5 px-6 transition-all duration-500 group ${
                      activeService === i
                        ? "bg-gold/[0.03] border-l-2 border-gold"
                        : "border-l-2 border-transparent hover:border-gold/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-heading text-xl md:text-2xl transition-colors duration-300 ${
                        activeService === i ? "text-gold" : "text-ivory/60 group-hover:text-ivory"
                      }`}>
                        {service.title}
                      </span>
                      <span className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 font-body ${
                        activeService === i ? "text-gold" : "text-ivory/20"
                      }`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </button>
                </SectionReveal>
              ))}
            </div>

            <div className="relative overflow-hidden min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="sticky top-32"
                >
                  {services[activeService] && (
                    <div>
                      <div
                        className="aspect-[16/10] bg-cover bg-center"
                        style={{ backgroundImage: `url(${services[activeService].image})` }}
                      />
                      <div className="mt-8">
                        <h2 className="font-heading text-3xl text-ivory">
                          {services[activeService].title}
                        </h2>
                        <p className="text-base text-ivory/50 mt-4 leading-relaxed font-body">
                          {services[activeService].description}
                        </p>
                        <div className="mt-8 grid grid-cols-2 gap-3">
                          {services[activeService].features.map((f) => (
                            <div key={f} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-gold/40" />
                              <span className="text-xs text-ivory/50 font-body">{f}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-10">
                          <MagneticButton href="/contact">
                            <span className="inline-block px-8 py-3.5 border border-gold/30 text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 font-body">
                              Inquire About This Service
                            </span>
                          </MagneticButton>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
