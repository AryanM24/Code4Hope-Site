const neutral = {
  0: "#ffffff",
  50: "#f6f7f9",
  200: "#e2e4e9",
  300: "#a9a9aa",
  400: "#989ca4",
  500: "#838995",
  600: "#616875",
  800: "#32363e",
  900: "#222223",
  950: "#09090b",
} as const

const blue = {
  200: "#dbe7ff",
  500: "#2954ff",
  600: "#1f4fff",
  700: "#182ebf",
} as const

const cyan = { 400: "#14ccff" } as const

const red = { 500: "#ff0000" } as const

const inkAlpha = (alpha: number) => `rgb(9 9 11 / ${alpha})`

export const colors = {
  transparent: "transparent",
  current: "currentColor",
  canvas: neutral[0],
  surface: neutral[50],
  hairline: neutral[200],
  control: neutral[500],
  stone: neutral[400],
  slate: neutral[600],
  charcoal: neutral[800],
  ink: neutral[950],
  link: blue[700],
  focus: blue[700],
  accent: blue[500],
  "accent-strong": blue[600],
  "accent-soft": blue[200],
  highlight: cyan[400],
  inverse: neutral[0],
  "inverse-muted": neutral[300],
  "inverse-subtle": neutral[900],
  "scrim-light": inkAlpha(0.4),
  scrim: inkAlpha(0.6),
  "scrim-heavy": inkAlpha(0.9),
  glass: "rgb(255 255 255 / 0.85)",
  glow: "rgb(219 231 255 / 0.35)",
  scrollbar: "rgb(152 156 164 / 0.55)",
  "image-outline": inkAlpha(0.1),
  "video-play": red[500],
} as const

export const layers = {
  header: "40",
  overlay: "50",
  "menu-backdrop": "60",
  menu: "61",
} as const

export const shadows = {
  subtle: `0 1px 2px 0 ${inkAlpha(0.04)}`,
  card: `0 4px 6px 0 ${inkAlpha(0.08)}`,
  modal: `0 12px 16px -4px ${inkAlpha(0.08)}`,
} as const
