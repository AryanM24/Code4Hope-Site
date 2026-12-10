/** @type {import('next').NextConfig} */

// Hosts we load images from. Every remote <Image> src must match one of these,
// otherwise Next refuses to optimize it and the page errors at render time.
const remoteImageHosts = [
  'd112y698adiu2z.cloudfront.net',
  'd2dmyh35ffsxbl.cloudfront.net',
  'docs.code4hope.net',
  'encrypted-tbn0.gstatic.com',
  'i.ytimg.com',
  'lh3.googleusercontent.com',
  'media.licdn.com',
  'ml-eu.globenewswire.com',
  'myainak.org',
  'www.aidsnap.com',
]

const nextConfig = {
  agentRules: false,
  images: {
    // AVIF first, WebP as the fallback — both are far smaller than the
    // source JPEG/PNG for the same visual quality.
    formats: ['image/avif', 'image/webp'],
    remotePatterns: remoteImageHosts.map((hostname) => ({
      protocol: 'https',
      hostname,
    })),
    // Sponsor logos and photos are static; cache the optimized variants for a
    // year instead of re-optimizing them on every deploy's first request.
    minimumCacheTTL: 31536000,
  },
}

export default nextConfig
