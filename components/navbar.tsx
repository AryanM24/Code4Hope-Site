"use client";

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const DONATE_URL = "https://hcb.hackclub.com/donations/start/code-4-hope"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Team", href: "/team" },
  { name: "Gallery", href: "/gallery" },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Blog", href: "https://blogs.code4hope.net/" },
]

const EASE = [0.22, 1, 0.36, 1] as const

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Close the menu whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // While the menu is open: lock page scroll, close on Escape, and move focus
  // into the panel (and back to the toggle when it closes).
  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      toggleButtonRef.current?.focus()
    }
  }, [isMenuOpen])

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && !href.startsWith("http") && pathname?.startsWith(href))

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/90 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/80">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center rounded-md" aria-label="Code4Hope home">
            <Image
              src="/c4h_logo1.png"
              alt="Code4Hope"
              width={404}
              height={74}
              className="h-6 w-auto md:h-7"
              priority
            />
          </Link>

          {/* Desktop navigation. Links carry their own 12px padding so the
              hover surface is comfortable; the row is pulled in by the same
              amount so the last item still ends on the container edge. */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    active ? "bg-surface text-ink" : "text-slate hover:bg-surface hover:text-ink"
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
            <Button asChild size="sm" className="ml-3">
              <a href={DONATE_URL}>Donate</a>
            </Button>
          </nav>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Mobile menu. AnimatePresence stays mounted inside the portal so the
          close animation actually plays. */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isMenuOpen && (
              <>
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="fixed inset-0 z-[60] bg-black/40 lg:hidden"
                  onClick={() => setIsMenuOpen(false)}
                  aria-hidden="true"
                />

                <motion.div
                  key="panel"
                  id="mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%", transition: { duration: 0.2, ease: EASE } }}
                  transition={{ duration: 0.3, ease: EASE }}
                  data-lenis-prevent
                  className="fixed right-0 top-0 z-[61] flex h-full w-[85%] max-w-xs flex-col bg-canvas shadow-modal lg:hidden"
                >
                  <div className="flex h-16 items-center justify-end border-b border-hairline px-4">
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={() => setIsMenuOpen(false)}
                      className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                  </div>

                  <nav aria-label="Main" className="flex-1 overflow-y-auto p-2">
                    <ul className="flex flex-col gap-1">
                      {navLinks.map((link) => {
                        const active = isActive(link.href)
                        return (
                          <li key={link.name}>
                            <Link
                              href={link.href}
                              onClick={() => setIsMenuOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className={`flex h-11 items-center rounded-xl px-3 text-base font-medium transition-colors duration-150 ${
                                active ? "bg-surface text-ink" : "text-charcoal hover:bg-surface hover:text-ink"
                              }`}
                            >
                              {link.name}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>

                  <div className="border-t border-hairline p-4">
                    <Button asChild className="w-full">
                      <a href={DONATE_URL} onClick={() => setIsMenuOpen(false)}>
                        Donate
                      </a>
                    </Button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  )
}
