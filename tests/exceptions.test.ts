import { existsSync } from "node:fs"

import { describe, expect, it } from "vitest"

import plugin from "../quality/eslint-plugin.mjs"
import exceptions from "../quality/exceptions.json"

describe("quality/exceptions.json lint entries", () => {
  it.each(exceptions.lint.map((entry) => [entry.files.join(", "), entry] as const))("%s is justified and current", (_files, entry) => {
    expect(entry.reason.length, "Give every exception a reason").toBeGreaterThan(20)
    expect(entry.files.filter((file) => !existsSync(file)), "Exception names a file that does not exist").toEqual([])
    const unknown = entry.rules.filter((rule) => rule.startsWith("code4hope/") && !(rule.slice("code4hope/".length) in plugin.rules))
    expect(unknown, "Exception names a rule that does not exist").toEqual([])
  })
})

describe("quality/exceptions.json link check skips", () => {
  it.each(exceptions.linkCheckSkips.map((entry) => [entry.host, entry] as const))("%s has a reason", (_host, entry) => {
    expect(entry.reason.length, "Give every skipped host a reason").toBeGreaterThan(20)
  })
})
