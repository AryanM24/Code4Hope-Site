const config = {
  testRunner: "vitest",
  mutate: ["lib/events.ts", "lib/format.ts", "lib/llms.ts", "lib/remote-image.ts"],
  reporters: ["clear-text", "progress"],
  thresholds: { high: 90, low: 80, break: 80 },
  tempDirName: ".stryker-tmp",
}

export default config
