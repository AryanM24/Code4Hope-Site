"use client";

// The older winners slider now renders the same component as the
// clean version, so both stay visually and behaviourally in sync.
import { WinnersSliderClean, type Winner } from "@/components/winners-slider-clean";

export type { Winner };

interface WinnersSliderProps {
  winners: Winner[];
  className?: string;
}

export default function WinnersSlider({ winners, className }: WinnersSliderProps) {
  return <WinnersSliderClean winners={winners} className={className} />;
}
