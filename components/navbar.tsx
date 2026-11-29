"use client";

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { buttonVariants } from "@/components/ui/button-variants"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const DONATE_URL = "https://hcb.hackclub.com/donations/start/code-4-hope"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Team", href: "/team" },
  { name: "Chapters", href: "/chapters" },
  { name: "Gallery", href: "/gallery" },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Blog", href: "https://blogs.code4hope.net/" },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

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
    <>
      <header className="sticky top-0 z-40 w-full border-b border-hairline bg-canvas/90 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/80">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between gap-6">
            <Link href="/" className="flex shrink-0 items-center rounded-md" aria-label="Code4Hope home">
              <Image
                src="/c4h_logo1.png"
                alt="Code4Hope"
                // Intrinsic size at the largest rendered height (28px), so the
                // optimizer serves a ~150px-wide file instead of an 800px one.
                width={153}
                height={28}
                className="h-6 w-auto md:h-7"
                loading="eager"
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
              {/* Plain links styled as buttons (no Slot), to keep the navbar's
                  client bundle small. */}
              <a href={DONATE_URL} className={buttonVariants({ size: "sm", className: "ml-3" })}>
                Donate
              </a>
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
      </header>

      {/* Mobile menu. Rendered beside the header rather than inside it: the
          header's backdrop-filter would otherwise trap these fixed layers inside
          its 64px box. It stays mounted and slides with a CSS transition, so
          the close animation plays without a motion library; `inert` and
          `invisible` keep it out of the tab order and away from clicks while
          it is closed. */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 transition-opacity ease-smooth-out lg:hidden ${
          isMenuOpen ? "opacity-100 duration-[250ms]" : "pointer-events-none opacity-0 duration-150"
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!isMenuOpen}
        data-lenis-prevent
        className={`fixed right-0 top-0 z-[61] flex h-full w-[85%] max-w-xs flex-col bg-canvas shadow-modal transition-[transform,visibility] ease-smooth-out lg:hidden ${
          isMenuOpen ? "visible translate-x-0 duration-300" : "invisible translate-x-full duration-200"
        }`}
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
          <a
            href={DONATE_URL}
            onClick={() => setIsMenuOpen(false)}
            className={buttonVariants({ className: "w-full" })}
          >
            Donate
          </a>
        </div>
      </div>
    </>
  )
}
