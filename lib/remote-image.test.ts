import { describe, expect, it } from "vitest"

import { isRemoteImage } from "@/lib/remote-image"

describe("isRemoteImage", () => {
  it.each(["https://example.org/a.png", "http://example.org/a.png"])("treats %s as remote", (src) => {
    expect(isRemoteImage(src)).toBe(true)
  })

  it.each(["/c4h2025.png", "ftp://example.org/a.png", "see https://example.org/a.png", undefined, { src: "/c4h2025.png" }])(
    "treats %s as local",
    (src) => {
      expect(isRemoteImage(src)).toBe(false)
    },
  )
})
