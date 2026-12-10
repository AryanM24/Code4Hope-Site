import { spawn, spawnSync } from "node:child_process"
import { readdirSync, statSync } from "node:fs"
import { join } from "node:path"

import { chromium } from "@playwright/test"

import budgets from "./budgets.json" with { type: "json" }

const PORT = 3200
const BASE = `http://127.0.0.1:${PORT}`
const RUNS = 3
const failures = []
const check = (label, value, limit, unit, fix) => {
  const ok = value <= limit
  console.log(`${ok ? "ok  " : "OVER"} ${label}: ${value}${unit} (budget ${limit}${unit})`)
  if (!ok) failures.push(`${label}: ${value}${unit} > ${limit}${unit}. ${fix}`)
}

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)],
  )
for (const file of files("public").filter((path) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(path))) {
  const kb = Math.round(statSync(file).size / 1024)
  if (kb > budgets.sourceImageKb) check(`image ${file}`, kb, budgets.sourceImageKb, " KB", "Resize or recompress the source image.")
}

const started = performance.now()
const NEXT = join("node_modules", "next", "dist", "bin", "next")
const build = spawnSync(process.execPath, [NEXT, "build"], { stdio: "inherit" })
if (build.status !== 0) process.exit(build.status ?? 1)
check("build", Math.round((performance.now() - started) / 100) / 10, budgets.buildSeconds, " s", "Find the slow step in the build output.")

const server = spawn(process.execPath, [NEXT, "start", "-p", String(PORT), "-H", "127.0.0.1"], { stdio: ["ignore", "pipe", "inherit"] })
await new Promise((resolve, reject) => {
  server.stdout.on("data", (chunk) => {
    if (String(chunk).includes("Ready")) resolve(undefined)
  })
  server.on("exit", (code) => reject(new Error(`next start exited with ${code}`)))
})

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text()
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname)
  .filter((path) => !path.endsWith(".pdf"))

const OBSERVE = `
window.__metrics = { lcp: 0, cls: 0, inp: 0 };
new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__metrics.lcp = e.startTime }).observe({ type: "largest-contentful-paint", buffered: true });
new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__metrics.cls += e.value }).observe({ type: "layout-shift", buffered: true });
new PerformanceObserver((list) => { for (const e of list.getEntries()) if (e.interactionId) window.__metrics.inp = Math.max(window.__metrics.inp, e.duration) }).observe({ type: "event", buffered: true, durationThreshold: 16 });
`
const nextFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined))))

async function measure(browser, route) {
  const context = await browser.newContext({ viewport: { width: 412, height: 823 }, isMobile: true, hasTouch: true })
  await context.addInitScript(OBSERVE)
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  await cdp.send("Network.enable")
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true })
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 })
  const types = new Map()
  const bytes = { Script: 0, Stylesheet: 0, Document: 0 }
  cdp.on("Network.responseReceived", (event) => types.set(event.requestId, event.type))
  cdp.on("Network.loadingFinished", (event) => {
    const type = types.get(event.requestId)
    if (type in bytes) bytes[type] += event.encodedDataLength
  })
  await page.goto(BASE + route, { waitUntil: "networkidle" })
  await page.click('button[aria-controls="mobile-menu"]')
  await page.evaluate(nextFrames)
  await page.keyboard.press("Escape")
  await page.evaluate(nextFrames)
  const metrics = await page.evaluate(() => window.__metrics)
  await context.close()
  return { ...metrics, js: bytes.Script, css: bytes.Stylesheet, html: bytes.Document }
}

const browser = await chromium.launch()
const kb = (value) => Math.round(value / 102.4) / 10
for (const route of routes) {
  const runs = []
  for (let run = 0; run < RUNS; run++) runs.push(await measure(browser, route))
  const median = (key) => runs.map((result) => result[key]).sort((a, b) => a - b)[Math.floor(RUNS / 2)]
  check(`${route} JS`, kb(median("js")), budgets.routeJsGzipKb, " KB", "Move work to a server component or load it on demand.")
  check(`${route} CSS`, kb(median("css")), budgets.routeCssGzipKb, " KB", "Remove unused styles; check the Tailwind content globs.")
  check(`${route} HTML`, kb(median("html")), budgets.routeHtmlGzipKb, " KB", "Render less markup up front, or move long content behind a dialog.")
  check(`${route} mobile LCP`, Math.round(median("lcp")), budgets.mobileLcpMs, " ms", "Make the largest element smaller, preload it, or serve it sooner.")
  check(`${route} CLS`, Math.round(Math.max(...runs.map((result) => result.cls)) * 1000) / 1000, budgets.cls, "", "Reserve space for the element that moves (width/height or aspect-ratio).")
  check(`${route} INP`, Math.round(median("inp")), budgets.inpMs, " ms", "Shorten the work in the handler or defer it.")
}
await browser.close()
server.kill()

if (failures.length > 0) {
  console.error(`\nOver budget:\n${failures.join("\n")}\nBudgets live in quality/budgets.json.`)
  process.exit(1)
}
