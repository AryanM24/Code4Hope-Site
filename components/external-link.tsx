import type { ComponentProps } from "react"

const NEW_TAB = "(opens in a new tab)"

export function ExternalLink({ children, "aria-label": label, ...props }: Omit<ComponentProps<"a">, "target" | "rel">) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer" aria-label={label === undefined ? undefined : `${label} ${NEW_TAB}`}>
      {children}
      {label === undefined && <span className="sr-only"> {NEW_TAB}</span>}
    </a>
  )
}
