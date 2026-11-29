"use client"

import type React from "react"
import { motion } from "framer-motion"

interface ScrollRevealProps {
  children: React.ReactNode
  width?: "full" | "auto"
  delay?: number
}

// One short fade-and-rise the first time a section scrolls into view.
// LoadingProvider wraps the app in <MotionConfig reducedMotion="user">, so
// people who ask for reduced motion get a plain fade with no movement.
export const ScrollReveal = ({ children, width = "full", delay = 0 }: ScrollRevealProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={width === "full" ? "w-full" : ""}
    >
      {children}
    </motion.div>
  )
}
