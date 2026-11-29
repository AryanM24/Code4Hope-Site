"use client"

import type React from "react"
import { useRef, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ImageComparisonSliderProps {
  beforeImage: string
  afterImage: string
  beforeAlt: string
  afterAlt: string
  /** Accessible name for the slider handle. */
  label?: string
  className?: string
}

const KEY_STEP = 5

export default function ImageComparisonSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  label = "Compare images",
  className,
}: ImageComparisonSliderProps) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)

  const moveTo = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)))
  }

  // Pointer events cover mouse, touch, and pen; capture keeps the drag going outside the box.
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    moveTo(e.clientX)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowDown"
        ? position - KEY_STEP
        : e.key === "ArrowRight" || e.key === "ArrowUp"
          ? position + KEY_STEP
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? 100
              : null
    if (next === null) return
    e.preventDefault()
    setPosition(Math.max(0, Math.min(100, next)))
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-[280px] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl bg-surface outline outline-1 -outline-offset-1 outline-black/10 sm:h-[400px]",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <Image src={beforeImage} alt={beforeAlt} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" draggable={false} />

      {/* Revealed from the left as the handle moves right */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={afterImage} alt={afterAlt} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" draggable={false} />
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${afterAlt}`}
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-canvas focus-visible:outline-none [&:focus-visible>span]:ring-2 [&:focus-visible>span]:ring-brand-blue-deep"
        style={{ left: `${position}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-canvas shadow-md">
          <span className="h-3 w-3 rounded-full bg-brand-blue-700" />
        </span>
      </div>
    </div>
  )
}
