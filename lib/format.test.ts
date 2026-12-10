import { describe, expect, it } from "vitest"

import { capitalize, numberWord } from "@/lib/format"

describe("numberWord", () => {
  it.each([
    [0, "zero"],
    [4, "four"],
    [12, "twelve"],
    [20, "twenty"],
    [21, "21"],
  ])("writes %i as %s", (n, word) => {
    expect(numberWord(n)).toBe(word)
  })
})

describe("capitalize", () => {
  it("upper-cases only the first letter", () => {
    expect(capitalize("four hackathons")).toBe("Four hackathons")
    expect(capitalize("")).toBe("")
  })
})

describe("number words", () => {
  it("has a distinct word for every number up to twenty", () => {
    const words = Array.from({ length: 21 }, (_, n) => numberWord(n))
    expect(words.every((word) => /^[a-z]+$/.test(word))).toBe(true)
    expect(new Set(words).size).toBe(21)
  })
})
