"use client";

import type React from "react";
import { useId } from "react";
import { X } from "lucide-react";
import clsx from "clsx";
import { useDialog } from "@/components/overlay";

export function DialogShell({
  title,
  meta,
  description,
  closeLabel,
  width,
  exiting,
  onClose,
  children,
}: {
  title: string;
  meta: React.ReactNode;
  description: string;
  closeLabel: string;
  width: "max-w-3xl" | "max-w-4xl";
  exiting: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { dialogRef, closeRef } = useDialog(onClose);
  const titleId = useId();
  const descId = useId();

  return (
    <div
      data-lenis-prevent
      className={clsx(
        exiting ? "overlay-exit pointer-events-none" : "overlay-enter",
        "fixed inset-0 z-overlay flex items-end justify-center bg-scrim sm:items-center sm:p-4"
      )}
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
        className={clsx(
          exiting ? "dialog-exit" : "dialog-enter",
          width,
          "flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-card sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl"
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 md:p-6">
          <div className="min-w-0 space-y-2">
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {title}
            </h2>
            {meta}
            <p id={descId} className="text-sm text-slate md:text-base">
              {description}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-2 -mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-ring focus-visible:ring-offset-0"
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>
  );
}
