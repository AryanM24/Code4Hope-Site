"use client";

import SponsorCarousel from "@/components/sponsor-carousel";

import { HeroSection } from "@/components/home/HeroSection";
import { TrackRecordSection } from "@/components/home/TrackRecordSection";
import { AboutSection } from "@/components/home/AboutSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GallerySection } from "@/components/home/GallerySection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <section
        id="sponsors"
        aria-labelledby="sponsors-heading"
        className="w-full border-b border-hairline py-8 md:py-10"
      >
        <h2
          id="sponsors-heading"
          className="container mx-auto mb-6 px-4 text-center text-base font-medium tracking-normal text-charcoal md:px-6"
        >
          Supported by industry sponsors
        </h2>
        <SponsorCarousel />
      </section>

      <TrackRecordSection />

      <AboutSection />

      <EventsSection />

      <GallerySection />
    </div>
  );
}
