// Renders docs/chapter-guide.html to public/chapter-guide.pdf.
// Usage: node docs/render-chapter-guide.mjs [--png <dir>]
// Needs Playwright with Chromium (npx playwright install chromium).
// --png also writes one PNG per page, for checking the layout.
import { createRequire } from "node:module"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"
import fs from "node:fs"

const require = createRequire(import.meta.url)
const { chromium } = require("playwright")

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const source = path.join(root, "docs/chapter-guide.html")
const output = path.join(root, "public/chapter-guide.pdf")
const pngIndex = process.argv.indexOf("--png")
const pngDir = pngIndex > -1 ? path.resolve(process.argv[pngIndex + 1]) : null

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pathToFileURL(source).href, { waitUntil: "networkidle" })
await page.evaluate(() => document.fonts.ready)
await page.pdf({ path: output, format: "Letter", printBackground: true, preferCSSPageSize: true })
console.log(`Wrote ${path.relative(root, output)}`)

if (pngDir) {
  // Rasterize the finished PDF with poppler's pdftoppm.
  fs.mkdirSync(pngDir, { recursive: true })
  const { execFileSync } = await import("node:child_process")
  execFileSync("pdftoppm", ["-png", "-r", "110", output, path.join(pngDir, "page")])
  console.log(`Wrote page PNGs to ${pngDir}`)
}

await browser.close()
