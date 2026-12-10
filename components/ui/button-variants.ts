import { cva } from "class-variance-authority"

// The button styles, in their own module so client components can use them
// without pulling tailwind-merge into the browser bundle (see
// components/button-client.tsx).
export const buttonVariants = cva(
  // Press feedback is a 0.96 scale; colour changes are a quick fade. Motion is
  // limited to these two properties and disappears under reduced motion.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold leading-[1.4] ring-offset-canvas transition-[color,background-color,border-color,transform] duration-150 ease-smooth-out active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-hairline disabled:text-slate disabled:opacity-100 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-ink text-inverse hover:bg-charcoal",
        secondary:
          "border border-hairline bg-canvas text-ink hover:bg-surface",
        inverse: "bg-canvas text-ink hover:bg-surface",
        "inverse-outline": "border border-inverse bg-transparent text-inverse hover:bg-scrim-light",
      },
      size: {
        default: "h-10 px-6",
        sm: "h-9 px-4",
        lg: "h-11 px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
