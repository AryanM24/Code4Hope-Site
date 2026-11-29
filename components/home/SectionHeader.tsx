import type React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** Short label above the heading, e.g. "Events". */
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional link or button shown on the right on wide screens. */
  action?: React.ReactNode;
  /** id for the heading, so the section can use aria-labelledby. */
  id?: string;
  className?: string;
}

// The one header pattern every homepage section uses: eyebrow, h2, lede,
// left-aligned on the container's text line, with an optional action that
// sits on the trailing edge and lines up with the bottom of the text.
export function SectionHeader({ eyebrow, title, description, action, id, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-12",
        className
      )}
    >
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-heading mt-3">
          {title}
        </h2>
        {description ? <p className="section-copy mt-4">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
