"use client";

import Image from "next/image";

interface LoadingScreenProps {
  /** Called once the fade-out finishes so the overlay can be unmounted. */
  onDone?: () => void;
}

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-label="Loading Code4Hope"
      onAnimationEnd={onDone}
      className="pointer-events-none fixed inset-0 z-[100] flex animate-loading-out items-center justify-center bg-canvas motion-reduce:hidden"
    >
      <Image
        src="/c4h_logo1.png"
        alt=""
        width={404}
        height={74}
        className="h-8 w-auto"
        priority
      />
    </div>
  );
}
