'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const footerLinks = {
  'Projects': [
    { label: 'All Projects', href: '/projects' },
    { label: 'Private Residences', href: '/projects?cat=residences' },
    { label: 'Landmark Buildings', href: '/projects?cat=landmarks' },
    { label: 'Hospitality', href: '/projects?cat=hospitality' },
    { label: 'Aviation', href: '/projects?cat=aviation' },
  ],
  'Services': [
    { label: 'Architecture', href: '/services#architecture' },
    { label: 'Interior Design', href: '/services#interior' },
    { label: 'Urban Planning', href: '/services#urban' },
    { label: 'Luxury Hospitality', href: '/services#hospitality' },
    { label: 'Aviation Infrastructure', href: '/services#aviation' },
  ],
  'Studio': [
    { label: 'About', href: '/about' },
    { label: 'Leadership', href: '/about#leadership' },
    { label: 'Process', href: '/about#process' },
    { label: 'Journal', href: '/journal' },
    { label: 'Careers', href: '/about#careers' },
  ],
  'Contact': [
    { label: 'Start a Project', href: '/contact' },
    { label: 'London Office', href: '/contact#london' },
    { label: 'New York Office', href: '/contact#newyork' },
    { label: 'Dubai Office', href: '/contact#dubai' },
    { label: 'Press Enquiries', href: '/contact#press' },
  ],
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: '#050505' }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(201, 168, 112, 0.25) 30%, rgba(201, 168, 112, 0.25) 70%, transparent 100%)' }}
      />

      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 60% 40% at 20% 80%, rgba(201, 168, 112, 0.03) 0%, transparent 100%),
            radial-gradient(ellipse 50% 50% at 80% 20%, rgba(201, 168, 112, 0.02) 0%, transparent 100%)
          `,
        }}
      />

      <div className="container-luxury relative">
        {/* Big brand statement */}
        <div
          className="py-16 lg:py-20"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.04em',
                  lineHeight: 0.92,
                  color: 'rgba(242, 237, 228, 0.08)',
                  userSelect: 'none',
                }}
              >
                OBSIDIAN
                <br />
                ATELIER
              </div>
            </div>

            <div className="lg:text-right">
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.1rem, 2vw, 1.75rem)',
                  fontWeight: 400,
                  fontStyle: 'italic',
                  color: 'rgba(242, 237, 228, 0.5)',
                  lineHeight: 1.4,
                  letterSpacing: '-0.01em',
                  marginBottom: '1.5rem',
                }}
              >
                "Architecture is the art of<br />
                making the impossible inevitable."
              </p>

              <Link
                href="/contact"
                className="btn-luxury btn-gold inline-flex"
                data-cursor="hover"
              >
                <span>Begin Inquiry</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M1 5h12M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation grid */}
        <div
          className="py-14 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                {category}
              </div>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '13px',
                        color: 'rgba(168, 168, 168, 0.55)',
                        fontWeight: 300,
                        transition: 'color 0.3s ease',
                        display: 'block',
                      }}
                      className="hover:text-ivory-dark"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Office locations */}
        <div
          className="py-10 grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
        >
          {[
            {
              city: 'London',
              address: '14 Savile Row, Mayfair\nLondon W1S 3JN, England',
              phone: '+44 20 7946 0958',
              email: 'london@obsidianatelier.com',
            },
            {
              city: 'New York',
              address: '432 Park Avenue, Suite 5400\nNew York, NY 10022, USA',
              phone: '+1 212 555 0147',
              email: 'newyork@obsidianatelier.com',
            },
            {
              city: 'Dubai',
              address: 'DIFC Gate Building, Level 14\nDubai, UAE',
              phone: '+971 4 555 0198',
              email: 'dubai@obsidianatelier.com',
            },
          ].map((office) => (
            <div key={office.city}>
              <div
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(168, 168, 168, 0.4)',
                  marginBottom: '0.75rem',
                }}
              >
                {office.city}
              </div>
              <pre
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '13px',
                  color: 'rgba(168, 168, 168, 0.5)',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  marginBottom: '0.75rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {office.address}
              </pre>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  color: 'rgba(168, 168, 168, 0.4)',
                  lineHeight: 1.8,
                }}
              >
                <div>{office.phone}</div>
                <div>{office.email}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span
              style={{
                fontFamily: 'var(--font-accent)',
                fontSize: '10px',
                letterSpacing: '0.15em',
                color: 'rgba(107, 107, 107, 0.6)',
              }}
            >
              © 2024 Obsidian Atelier Ltd. All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((item) => (
              <Link
                key={item}
                href="#"
                style={{
                  fontFamily: 'var(--font-accent)',
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  color: 'rgba(107, 107, 107, 0.5)',
                  transition: 'color 0.3s ease',
                }}
                className="hover:text-stone"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            {['IG', 'LI', 'TW'].map((social) => (
              <Link
                key={social}
                href="#"
                className="w-8 h-8 flex items-center justify-center transition-all duration-300 hover:border-gold-dark"
                style={{
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-accent)',
                    fontSize: '9px',
                    letterSpacing: '0.1em',
                    color: 'rgba(107, 107, 107, 0.6)',
                  }}
                >
                  {social}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
