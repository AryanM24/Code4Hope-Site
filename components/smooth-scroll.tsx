"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";

// Site-wide smooth scrolling with Lenis. Mounted once from the root layout.
//
// - Lenis is loaded with a dynamic import once the browser is idle after the
//   first load, so it is not part of the initial JavaScript and never competes
//   with the first paint. Until then the page scrolls natively.
// - It drives itself from a single requestAnimationFrame loop (autoRaf).
// - Off entirely when the visitor asks for reduced motion (and switches
//   on/off live if that setting changes).
// - Same-page #hash links glide to their target. Lenis reads the html
//   scroll-padding-top from globals.css, so targets land below the 64px
//   sticky navbar, the same as a native jump would.
// - Modals, the gallery lightbox and the mobile menu lock the page by
//   setting `overflow: hidden` on <body>. We watch for that and pause Lenis
//   while it is set, so the page underneath cannot be wheeled. Their own
//   scroll areas carry `data-lenis-prevent` so they scroll natively.
// - A route change jumps to the top immediately instead of carrying the
//   previous page's scroll momentum over.
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: MutationObserver | null = null;
    let cancelled = false;
    let loading = false;

    const syncWithBodyLock = () => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    };

    const onClick = (event: MouseEvent) => {
      const lenis = lenisRef.current;
      if (!lenis || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href*='#']") : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === "_blank") return;

      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;
      if (url.search !== window.location.search || !url.hash) return;

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      // Stop the native jump (and Next's Link handling) so Lenis does the scroll.
      event.preventDefault();
      lenis.scrollTo(target);
      if (url.hash !== window.location.hash) window.history.pushState(null, "", url.hash);
    };

    const start = () => {
      if (lenisRef.current || loading) return;
      loading = true;
      void import("lenis").then(({ default: LenisClass }) => {
        loading = false;
        if (cancelled || reduceMotion.matches || lenisRef.current) return;
        lenisRef.current = new LenisClass({ autoRaf: true, stopInertiaOnNavigate: true });
        observer = new MutationObserver(syncWithBodyLock);
        observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
        syncWithBodyLock();
      });
    };

    const stop = () => {
      observer?.disconnect();
      observer = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

    const onPreferenceChange = () => (reduceMotion.matches ? stop() : start());

    // Wait for the page to settle before pulling Lenis in.
    const hasIdle = typeof window.requestIdleCallback === "function";
    const idle = hasIdle
      ? window.requestIdleCallback(onPreferenceChange, { timeout: 3000 })
      : setTimeout(onPreferenceChange, 1500);

    reduceMotion.addEventListener("change", onPreferenceChange);
    // Capture phase, so this runs before React's handlers and Next's Link.
    document.addEventListener("click", onClick, true);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      reduceMotion.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("click", onClick, true);
      stop();
    };
  }, []);

  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
