"use client"

import { useEffect, useRef, useCallback } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 }

  const cursorX = useSpring(mouseX, springConfig)
  const cursorY = useSpring(mouseY, springConfig)

  const hoveredRef = useRef(false)
  const linkRef = useRef(false)

  const onMouseMove = useCallback((e: MouseEvent) => {
    mouseX.set(e.clientX)
    mouseY.set(e.clientY)
  }, [mouseX, mouseY])

  const onMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    const isLink = target.closest("a, button, [data-cursor-hover], input, textarea, select")
    const isMagnetic = target.closest("[data-magnetic]")

    if (isMagnetic) {
      linkRef.current = true
      hoveredRef.current = true
    } else if (isLink) {
      hoveredRef.current = true
      linkRef.current = false
    } else {
      hoveredRef.current = false
      linkRef.current = false
    }

    if (cursorRef.current) {
      cursorRef.current.style.width = hoveredRef.current ? "48px" : "12px"
      cursorRef.current.style.height = hoveredRef.current ? "48px" : "12px"
      cursorRef.current.style.borderColor = hoveredRef.current ? "rgba(201, 168, 76, 0.5)" : "rgba(245, 240, 232, 0.3)"
      cursorRef.current.style.backgroundColor = hoveredRef.current ? "rgba(201, 168, 76, 0.08)" : "transparent"
    }
  }, [])

  useEffect(() => {
    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseover", onMouseOver)
    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseover", onMouseOver)
    }
  }, [onMouseMove, onMouseOver])

  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      * { cursor: none !important; }
      @media (hover: none) and (pointer: coarse) {
        * { cursor: auto !important; }
        .custom-cursor { display: none !important; }
      }
    `
    document.head.appendChild(style)
    return () => { style.remove() }
  }, [])

  return (
    <>
      <motion.div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border transition-all duration-300 ease-out"
        style={{
          x: cursorX,
          y: cursorY,
          width: 12,
          height: 12,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "transparent",
          borderColor: "rgba(245, 240, 232, 0.3)",
          borderWidth: 1,
        }}
      />
      <motion.div
        ref={followerRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div className="w-2 h-2 rounded-full bg-gold/30" />
      </motion.div>
    </>
  )
}
