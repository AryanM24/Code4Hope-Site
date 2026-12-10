import type React from "react";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24">
      <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
        {title}
      </h1>
      <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">{description}</p>
      {children}
    </header>
  );
}
