"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"

const footerLinks = [
  {
    title: "Practice",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/services", label: "Services" },
      { href: "/about", label: "About" },
      { href: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services#architecture", label: "Architecture" },
      { href: "/services#interior", label: "Interior Design" },
      { href: "/services#urban", label: "Urban Planning" },
      { href: "/services#hospitality", label: "Luxury Hospitality" },
      { href: "/services#aviation", label: "Aviation Infrastructure" },
    ],
  },
  {
    title: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/contact#careers", label: "Careers" },
      { href: "/contact#press", label: "Press" },
    ],
  },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-charcoal border-t border-gold/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-10">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link href="/" className="inline-block group">
                <h3 className="font-heading text-2xl md:text-3xl tracking-[0.25em] text-ivory">
                  OBSIDIAN
                  <span className="text-gold ml-1">.</span>
                </h3>
                <p className="text-xs tracking-[0.3em] text-gold/50 uppercase mt-1 font-body">
                  Atelier
                </p>
              </Link>
              <p className="text-sm text-ivory/40 leading-relaxed mt-8 max-w-sm font-body">
                Designing the extraordinary for the world&apos;s most discerning clients. 
                Architecture, interiors, and master planning without compromise.
              </p>
              <div className="mt-8 flex gap-4">
                {["IG", "LI", "YT", "BE"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-10 h-10 rounded-full border border-gold/10 flex items-center justify-center text-xs tracking-wider text-ivory/40 hover:text-gold hover:border-gold/30 transition-all duration-300 font-body"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-3 gap-10">
            {footerLinks.map((group) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h4 className="text-xs tracking-[0.2em] uppercase text-gold/60 mb-6 font-body">
                  {group.title}
                </h4>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ivory/50 hover:text-ivory transition-colors duration-300 font-body"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-xs tracking-[0.2em] uppercase text-gold/60 mb-6 font-body">
                Newsletter
              </h4>
              <p className="text-sm text-ivory/40 mb-6 font-body">
                Receive our latest projects and insights.
              </p>
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent border-b border-gold/20 pb-3 text-sm text-ivory placeholder:text-ivory/20 outline-none focus:border-gold/60 transition-colors duration-300 pr-12 font-body"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-0 bottom-2 text-xs tracking-[0.15em] uppercase text-gold/60 hover:text-gold transition-colors duration-300 font-body"
                >
                  {subscribed ? "Sent" : "Send"}
                </button>
              </form>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-gold/60 mt-3 font-body"
                >
                  Thank you for subscribing.
                </motion.p>
              )}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 pt-10 border-t border-gold/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-ivory/20 font-body">
            &copy; {new Date().getFullYear()} Obsidian Atelier. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-ivory/20 hover:text-ivory/40 transition-colors duration-300 font-body">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-ivory/20 hover:text-ivory/40 transition-colors duration-300 font-body">
              Terms of Service
            </a>
          </div>
          <p className="text-xs text-ivory/10 font-body">
            Crafted with intent.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
