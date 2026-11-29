import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import clsx from "clsx"
import type { ButtonProps } from "@/components/ui/button"
import { buttonVariants } from "@/components/ui/button-variants"

// The same Button as components/ui/button, for use inside client components.
// It joins classes with clsx instead of tailwind-merge, which keeps about 7KB
// of gzipped JavaScript out of every page. That is safe only while the extra
// `className` does not fight a variant class (margins and widths are fine; to
// recolour a button, use the server-side ui/button, which merges properly).
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return <Comp className={clsx(buttonVariants({ variant, size }), className)} ref={ref} {...props} />
  }
)
Button.displayName = "Button"

export { Button }
