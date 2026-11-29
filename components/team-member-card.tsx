"use client"

import { useState } from "react"
import Image from "next/image"
import clsx from "clsx"
import { isRemoteImage } from "@/lib/remote-image"

export interface TeamMemberCardProps {
  name: string
  title: string
  image: string
  /** Public professional profile. Leave empty rather than linking a placeholder. */
  linkedin?: string
  className?: string
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

export function TeamMemberCard({ name, title, image, linkedin, className }: TeamMemberCardProps) {
  // Some photos are hot-linked from other sites and can expire; show initials instead of a broken image.
  const [failed, setFailed] = useState(!image)

  return (
    <article className={clsx("flex h-full flex-col rounded-2xl border border-hairline bg-card p-2", className)}>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface outline outline-1 -outline-offset-1 outline-black/10">
        {failed ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-3xl font-semibold tracking-tight text-slate"
          >
            {initials(name)}
          </span>
        ) : (
          <Image
            src={image}
            unoptimized={isRemoteImage(image)}
            alt={`Portrait of ${name}`}
            fill
            sizes="(max-width: 640px) 50vw, 192px"
            className="object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
        <h3 className="text-base font-semibold leading-snug text-ink">{name}</h3>
        <p className="mt-1 text-pretty text-sm leading-snug text-slate">{title}</p>
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on LinkedIn (opens in a new tab)`}
            className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-brand-blue-deep underline-offset-4 transition-colors duration-150 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
            </svg>
            LinkedIn
          </a>
        )}
      </div>
    </article>
  )
}
