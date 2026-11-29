// The few images still hot-linked from other sites are served straight from
// their origin rather than through the Next image optimizer: those hosts block
// server-side fetches, which would turn them into broken images. Anything we
// can copy into public/ should live there instead so it gets optimized.
export function isRemoteImage(src?: unknown) {
  return typeof src === "string" && /^https?:\/\//.test(src)
}
