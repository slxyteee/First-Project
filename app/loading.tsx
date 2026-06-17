'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Loading() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 20
      })
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ background: 'var(--color-obsidian)' }}
    >
      {/* Logo */}
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '28px',
              fontWeight: 500,
              letterSpacing: '0.25em',
              color: 'var(--color-ivory)',
            }}
          >
            OBSIDIAN
          </span>
          <span
            style={{
              fontFamily: 'var(--font-accent)',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.6em',
              color: 'var(--color-gold)',
              marginTop: '3px',
            }}
          >
            ATELIER
          </span>
        </motion.div>

        {/* Progress bar */}
        <div className="w-32 h-px" style={{ background: 'rgba(255,255,255,0.08)' }}>
          <motion.div
            className="h-full"
            style={{ background: 'var(--color-gold)' }}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}
