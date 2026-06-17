'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

const navLinks = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/journal' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      setScrolled(y > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navOpacity = Math.min(scrollY / 200, 0.92)
  const blurAmount = Math.min(8 + (scrollY / 200) * 20, 28)

  return (
    <>
      {/* Main Navigation */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          height: scrolled ? '64px' : '80px',
          transition: 'height 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `rgba(8, 8, 8, ${navOpacity})`,
            backdropFilter: `blur(${blurAmount}px) saturate(1.4)`,
            WebkitBackdropFilter: `blur(${blurAmount}px) saturate(1.4)`,
            borderBottom: `1px solid rgba(255, 255, 255, ${scrolled ? 0.06 : 0.03})`,
            transition: 'border-color 0.4s ease',
          }}
        />

        <div className="container-luxury h-full flex items-center justify-between relative">
          {/* Logo */}
          <Link href="/" className="group relative z-10">
            <motion.div
              animate={{ scale: scrolled ? 0.95 : 1 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col leading-none"
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: scrolled ? '18px' : '22px',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  color: '#F2EDE4',
                  transition: 'font-size 0.4s ease',
                }}
              >
                OBSIDIAN
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.55em',
                  color: 'rgba(201, 168, 112, 0.9)',
                  marginTop: '2px',
                  textTransform: 'uppercase',
                  transition: 'all 0.4s ease',
                }}
              >
                ATELIER
              </span>
            </motion.div>
          </Link>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} active={pathname === link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="hidden lg:flex btn-luxury btn-outline-gold text-[11px]"
            >
              <span>Inquire</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden relative w-8 h-6 flex flex-col justify-between"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
                className="block w-full h-px bg-ivory"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                className="block w-3/4 h-px bg-ivory"
                transition={{ duration: 0.3 }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
                className="block w-full h-px bg-ivory"
                transition={{ duration: 0.3 }}
              />
            </button>
          </div>
        </div>

        {/* Gold accent line at bottom when scrolled */}
        <motion.div
          className="absolute bottom-0 left-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(201, 168, 112, 0.3), transparent)' }}
          animate={{ opacity: scrolled ? 1 : 0, width: scrolled ? '100%' : '0%' }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(8, 8, 8, 0.97)' }}
          >
            {/* Background texture */}
            <div className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 80% 20%, rgba(201, 168, 112, 0.05) 0%, transparent 60%),
                  radial-gradient(circle at 20% 80%, rgba(201, 168, 112, 0.03) 0%, transparent 60%)`,
              }}
            />

            <div className="container-luxury h-full flex flex-col justify-center">
              <nav className="flex flex-col gap-2">
                {[{ label: 'Home', href: '/' }, ...navLinks, { label: 'Contact', href: '/contact' }].map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.4, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    <Link
                      href={link.href}
                      className="block py-3 group"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                          fontWeight: 400,
                          letterSpacing: '-0.02em',
                          color: pathname === link.href ? 'var(--color-gold)' : 'rgba(242, 237, 228, 0.8)',
                          transition: 'color 0.3s ease',
                          display: 'block',
                          lineHeight: 1.1,
                        }}
                      >
                        {link.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-16 flex items-center gap-6"
              >
                <span style={{ fontFamily: 'var(--font-accent)', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--color-stone)' }}>
                  OBSIDIAN ATELIER
                </span>
                <span className="h-px w-12 bg-stone opacity-40" />
                <span style={{ fontFamily: 'var(--font-accent)', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--color-stone)' }}>
                  EST. 2008
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={href}
      className="relative group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        style={{
          fontFamily: 'var(--font-accent)',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: active ? 'var(--color-gold-light)' : 'rgba(242, 237, 228, 0.65)',
          transition: 'color 0.3s ease',
          display: 'block',
        }}
        className={hovered ? '!text-ivory' : ''}
      >
        {children}
      </span>

      {/* Underline */}
      <motion.span
        className="absolute -bottom-1 left-0 h-px"
        style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }}
        animate={{ width: active || hovered ? '100%' : '0%' }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </Link>
  )
}
