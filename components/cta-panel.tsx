import type React from "react";
import clsx from "clsx";

export function CtaPanel({
  title,
  description,
  actions,
  stackUntil,
  width,
}: {
  title: string;
  description: React.ReactNode;
  actions: React.ReactNode;
  stackUntil: "md" | "lg";
  width: "max-w-5xl" | "max-w-6xl";
}) {
  return (
    <div
      className={clsx(
        "reveal mx-auto flex flex-col gap-6 rounded-3xl bg-surface p-8 md:p-12",
        width,
        stackUntil === "md"
          ? "md:flex-row md:items-center md:justify-between"
          : "lg:flex-row lg:items-center lg:justify-between"
      )}
    >
      <div className="max-w-xl">
        <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">{title}</h2>
        <p className="text-pretty text-slate">{description}</p>
      </div>
      {actions}
    </div>
  );
}
