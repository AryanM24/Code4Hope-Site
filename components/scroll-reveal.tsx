import type React from "react"
import { cn } from "@/lib/utils"

interface ScrollRevealProps {
  children: React.ReactNode
  width?: "full" | "auto"
  className?: string
}

// One short fade-and-rise as a section scrolls into view. The effect is the
// CSS `.reveal` class in app/globals.css (a scroll-driven animation), so this
// is a plain server component: no JavaScript, and the content is fully visible
// in the server HTML, with reduced motion and in browsers without support.
export const ScrollReveal = ({ children, width = "full", className }: ScrollRevealProps) => {
  return <div className={cn("reveal", width === "full" && "w-full", className)}>{children}</div>
}
