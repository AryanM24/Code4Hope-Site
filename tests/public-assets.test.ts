import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import exceptions from "@/quality/exceptions.json"

const root = path.resolve(__dirname, "..")
const publicDir = path.join(root, "public")
const sourceRoots = ["app", "components", "lib", "docs", "next.config.mjs", "public/llms.txt", "public/llms-full.txt"]
const sourceExtensions = /\.(tsx?|mjs|css|html|txt)$/

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const publicFiles = walk(publicDir).map((file) => path.relative(publicDir, file).split(path.sep).join("/"))
const source = sourceRoots
  .map((entry) => path.join(root, entry))
  .flatMap((entry) => (statSync(entry).isDirectory() ? walk(entry) : [entry]))
  .filter((file) => sourceExtensions.test(file))
  .map((file) => readFileSync(file, "utf8"))
  .join("\n")

const allowed = new Set(exceptions.unreferencedPublicFiles.map((entry) => entry.path))

describe("public/", () => {
  it("has no file that nothing references", () => {
    const orphans = publicFiles.filter((file) => !allowed.has(file) && !source.includes(`/${file}`))
    expect(orphans, "Delete these files, or reference them; a published document goes in quality/exceptions.json with a reason").toEqual([])
  })

  it("has every local asset the code references", () => {
    const referenced = [...source.matchAll(/["'(]\/((?:[\w@ ().-]+\/)*[\w@ ().-]+\.(?:png|jpe?g|svg|webp|pdf|ico))["')?]/gi)].map((match) => match[1])
    const missing = [...new Set(referenced)].filter((file) => !publicFiles.includes(file))
    expect(missing, "These paths are referenced but missing from public/: add the file or fix the path").toEqual([])
  })

  it("lists only real files as exceptions", () => {
    const stale = [...allowed].filter((file) => !publicFiles.includes(file))
    expect(stale, "Remove these entries from quality/exceptions.json").toEqual([])
  })
})
