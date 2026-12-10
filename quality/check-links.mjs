import exceptions from "./exceptions.json" with { type: "json" }

const base = process.argv[2] ?? "https://code4hope.net"
const skipped = new Set(exceptions.linkCheckSkips.map((entry) => entry.host))

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => new URL(match[1]))
  .filter((url) => !url.pathname.endsWith(".pdf"))
  .map((url) => `${base}${url.pathname}`)

const targets = new Map()
for (const page of pages) {
  const html = await (await fetch(page)).text()
  for (const [, attr, raw] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (raw.startsWith("mailto:") || raw.startsWith("#") || raw.startsWith("data:") || raw.startsWith("/_next/")) continue
    const url = new URL(raw.replaceAll("&amp;", "&"), page)
    if (skipped.has(url.hostname)) continue
    const key = url.href.split("#")[0]
    if (!targets.has(key)) targets.set(key, `${attr} on ${page}`)
  }
}

const broken = []
for (const [url, where] of targets) {
  const response = await fetch(url, { redirect: "follow", headers: { "user-agent": "code4hope-link-check" } }).catch((error) => ({
    status: `${error.cause?.code ?? error.message}`,
  }))
  if (typeof response.status !== "number" || response.status >= 400) broken.push(`${response.status} ${url} (${where})`)
}

console.log(`Checked ${targets.size} links and images on ${pages.length} pages.`)
if (broken.length > 0) {
  console.error(`Broken:\n${broken.sort().join("\n")}\nFix or remove each link. A host that blocks automated checks goes in linkCheckSkips in quality/exceptions.json with a reason.`)
  process.exit(1)
}
