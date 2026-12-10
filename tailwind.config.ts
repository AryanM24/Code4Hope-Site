import type { Config } from "tailwindcss"

import { colors, layers, shadows } from "./lib/tokens"

const config = {
  // Only the folders that hold markup. Wider globs pull in stray files and
  // bloat the render-blocking stylesheet.
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    colors,
    boxShadow: { ...shadows, none: "none" },
    zIndex: layers,
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-dm-sans)", "Inter", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      transitionTimingFunction: {
        "smooth-out": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
        hero: "32px",
        full: "9999px",
      },
      keyframes: {
        // Seamless logo/news strip: content is rendered twice, so moving by
        // half the track lands exactly where it started.
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
