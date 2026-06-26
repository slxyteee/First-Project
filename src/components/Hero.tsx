"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { MagneticButton } from "./MagneticButton"

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }
    window.addEventListener("mousemove", onMouseMove)
    return () => window.removeEventListener("mousemove", onMouseMove)
  }, [])

  return (
    <section
      ref={ref}
      className="relative h-[110vh] w-full overflow-hidden bg-obsidian"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y, scale, opacity }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=85)",
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`,
            transition: "transform 0.2s ease-out",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/30 to-transparent" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[20%] right-[10%] w-64 h-64 rounded-full border border-gold/5"
          animate={{
            x: mousePos.x * 30,
            y: mousePos.y * 30,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 30 }}
        />
        <motion.div
          className="absolute top-[40%] left-[5%] w-32 h-32 rounded-full border border-ivory/5"
          animate={{
            x: mousePos.x * -20,
            y: mousePos.y * -20,
          }}
          transition={{ type: "spring", stiffness: 40, damping: 30 }}
        />
        <motion.div
          className="absolute bottom-[30%] right-[20%] w-48 h-48 rounded-full bg-gold/[0.02]"
          animate={{
            x: mousePos.x * 25,
            y: mousePos.y * 25,
          }}
          transition={{ type: "spring", stiffness: 45, damping: 30 }}
        />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-10 max-w-[1440px] mx-auto">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-block text-xs tracking-[0.3em] uppercase text-gold/70 mb-6 font-body">
              Obsidian Atelier
            </span>
          </motion.div>

          <motion.h1
            className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[8rem] leading-[0.9] tracking-tight text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 1.2 }}
          >
            <motion.span
              className="block overflow-hidden"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              transition={{ delay: 2.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="block">Designing</span>
            </motion.span>
            <motion.span
              className="block overflow-hidden mt-2"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              transition={{ delay: 2.7, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="gold-text">the</span>
            </motion.span>
            <motion.span
              className="block overflow-hidden mt-2"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              transition={{ delay: 3.0, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="block">Extraordinary.</span>
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-ivory/50 mt-8 max-w-xl leading-relaxed font-body font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            An ultra-luxury architecture and design studio crafting iconic spaces 
            for the world&apos;s most discerning clients.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.6, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <MagneticButton href="/projects">
              <span className="inline-block px-8 py-3.5 border border-gold text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 font-body">
                View Our Work
              </span>
            </MagneticButton>
            <MagneticButton href="/contact">
              <span className="inline-block px-8 py-3.5 border border-ivory/20 text-ivory/70 text-xs tracking-[0.2em] uppercase hover:border-ivory/40 hover:text-ivory transition-all duration-500 font-body">
                Inquire
              </span>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-12 left-6 md:left-10 flex items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.15em] text-ivory/20 font-body uppercase">
            Scroll
          </span>
          <motion.div
            className="w-8 h-px bg-gold/30"
            animate={{ width: [32, 64, 32] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.div
          className="absolute bottom-12 right-6 md:right-10 text-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 0.8 }}
        >
          <p className="text-[10px] tracking-[0.2em] text-ivory/15 uppercase font-body">
            Since 1998
          </p>
        </motion.div>
      </div>
    </section>
  )
}
