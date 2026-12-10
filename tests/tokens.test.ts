import { globSync, readFileSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { colors } from "@/lib/tokens"

const css = readFileSync("app/globals.css", "utf8")
const sources = [css, ...globSync(["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"]).filter((file) => file !== "lib/tokens.ts").map((file) => readFileSync(file, "utf8"))].join("\n")

const luminance = (hex: string) => {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
  const [r = 0, g = 0, b = 0] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05)
}

describe("colour tokens", () => {
  it("keeps raw colours out of globals.css", () => {
    expect(css.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/gi), "Use theme(\"colors.<role>\") with a role from lib/tokens.ts").toBeNull()
  })

  it("allows !important only in the reduced-motion reset", () => {
    const outside = css.replace(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\n\}\n/, "")
    expect(outside.match(/!important/g), "Fix the specificity instead of adding !important").toBeNull()
  })

  it.each(Object.keys(colors).filter((role) => role !== "transparent" && role !== "current"))("uses the %s role", (role) => {
    const used = new RegExp(`(?:-${role}(?![\\w-])|colors\\.${role}\\b)`).test(sources)
    expect(used, `Delete the unused role "${role}" from lib/tokens.ts`).toBe(true)
  })

  it.each([
    ["ink", "canvas", 4.5],
    ["charcoal", "canvas", 4.5],
    ["slate", "canvas", 4.5],
    ["slate", "surface", 4.5],
    ["ink", "surface", 4.5],
    ["link", "canvas", 4.5],
    ["link", "accent-soft", 4.5],
    ["inverse", "ink", 4.5],
    ["inverse", "charcoal", 4.5],
    ["inverse-muted", "ink", 4.5],
    ["inverse", "accent-strong", 4.5],
    ["control", "canvas", 3],
    ["focus", "canvas", 3],
  ] as const)("%s on %s meets %d:1", (fg, bg, minimum) => {
    expect(contrast(colors[fg], colors[bg])).toBeGreaterThanOrEqual(minimum)
  })
})
