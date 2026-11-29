"use client";

import { useId } from "react";
import { X } from "lucide-react";
import { useDialog } from "@/components/overlay";
import { renderContent, type Policy } from "@/lib/data/legal-policies";

// The policy dialog. Loaded on demand the first time a visitor opens a policy.
// Escape closes, focus moves in and stays in, body scroll locks.
export default function PolicyDetailDialog({
  policy,
  exiting,
  onClose,
}: {
  policy: Policy;
  exiting: boolean;
  onClose: () => void;
}) {
  const { dialogRef, closeRef } = useDialog(onClose);
  const titleId = useId();
  const descId = useId();

  return (
    <div
      data-lenis-prevent
      className={`${exiting ? "overlay-exit pointer-events-none" : "overlay-enter"} fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className={`${exiting ? "dialog-exit" : "dialog-enter"} flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 md:p-6">
          <div className="min-w-0 space-y-1">
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {policy.title}
            </h2>
            <p className="text-sm text-slate tabular-nums">Last updated {policy.lastUpdated}</p>
            <p id={descId} className="pt-1 text-sm text-slate md:text-base">
              {policy.description}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${policy.title}`}
            className="-mr-2 -mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="space-y-8 p-5 md:p-6">
            {policy.content.sections.map((section) => (
              <section key={section.title}>
                <h3 className="mb-3 text-lg font-semibold text-ink">{section.title}</h3>
                <div className="max-w-prose space-y-4 text-sm leading-relaxed text-slate md:text-base">
                  {section.content.map((block, index) => (
                    <div key={index}>{renderContent(block)}</div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
