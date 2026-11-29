"use client"

import React, { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type MasonryColumns =
  | number
  | {
      default?: number
      sm?: number
      md?: number
      lg?: number
    }

interface MasonryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: MasonryColumns
  /** Gap in px, used both between columns and between items in a column. */
  gap?: number
  children: React.ReactNode
}

// Breakpoints match Tailwind's sm / md / lg.
function resolveColumnCount(columns: MasonryColumns, width = 0) {
  if (typeof columns === "number") return columns
  if (width >= 1024 && columns.lg) return columns.lg
  if (width >= 768 && columns.md) return columns.md
  if (width >= 640 && columns.sm) return columns.sm
  return columns.default ?? 1
}

const DEFAULT_COLUMNS: MasonryColumns = { default: 1, sm: 2, md: 3, lg: 4 }

export default function MasonryGrid({
  columns = DEFAULT_COLUMNS,
  gap = 16,
  children,
  className,
  style,
  ...props
}: MasonryGridProps) {
  // Start from the smallest layout so server and client render the same markup.
  const [columnCount, setColumnCount] = useState(() => resolveColumnCount(columns))
  const items = React.Children.toArray(children)

  // Primitive key so an inline `columns` object doesn't re-run the effect every render.
  const columnsKey = JSON.stringify(columns)

  useEffect(() => {
    const parsed = JSON.parse(columnsKey) as MasonryColumns
    const update = () => setColumnCount(resolveColumnCount(parsed, window.innerWidth))
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [columnsKey])

  return (
    <div
      className={cn("grid items-start", className)}
      style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`, gap: `${gap}px`, ...style }}
      {...props}
    >
      {Array.from({ length: columnCount }).map((_, colIndex) => (
        <div key={colIndex} className="flex flex-col" style={{ gap: `${gap}px` }}>
          {items.filter((_, index) => index % columnCount === colIndex)}
        </div>
      ))}
    </div>
  )
}
