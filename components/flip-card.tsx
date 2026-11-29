"use client"

import type React from "react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface FlipCardProps {
  frontContent: React.ReactNode
  backContent: React.ReactNode
  /** Optional accessible name for the toggle. Without it, the visible face is read out. */
  label?: string
  className?: string
}

/**
 * A card that flips to show more detail. It is a real button, so it works with
 * the keyboard and announces its state. With reduced motion turned on, the faces
 * swap instantly instead of rotating.
 */
export default function FlipCard({ frontContent, backContent, label, className }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <button
      type="button"
      aria-pressed={isFlipped}
      aria-label={label}
      onClick={() => setIsFlipped((flipped) => !flipped)}
      className={cn(
        "relative block h-full min-h-[200px] w-full rounded-xl text-left [perspective:1000px]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2",
        className,
      )}
    >
      <span
        className={cn(
          "relative block h-full w-full transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
          isFlipped && "[transform:rotateY(180deg)]",
        )}
      >
        <span
          aria-hidden={isFlipped}
          className="absolute inset-0 block overflow-hidden rounded-xl bg-canvas [backface-visibility:hidden]"
        >
          {frontContent}
        </span>
        <span
          aria-hidden={!isFlipped}
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-brand-blue-deep p-6 text-center text-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          {backContent}
        </span>
      </span>
    </button>
  )
}
