import { cva } from "class-variance-authority"

// The button styles, in their own module so client components can use them
// without pulling tailwind-merge into the browser bundle (see
// components/button-client.tsx).
export const buttonVariants = cva(
  // Press feedback is a 0.96 scale; colour changes are a quick fade. Motion is
  // limited to these two properties and disappears under reduced motion.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold leading-[1.4] ring-offset-background transition-[color,background-color,border-color,transform] duration-150 ease-smooth-out active:scale-[0.96] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-hairline disabled:text-muted disabled:opacity-100 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-charcoal",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-ink bg-transparent text-ink hover:bg-surface",
        secondary:
          "border border-hairline bg-canvas text-ink hover:bg-surface",
        ghost: "bg-transparent text-ink hover:bg-surface",
        link: "h-auto rounded-none px-0 text-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6",
        sm: "h-9 px-4",
        lg: "h-11 px-8",
        icon: "h-10 w-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
