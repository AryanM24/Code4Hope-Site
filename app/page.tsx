"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import SponsorCarousel from "@/components/sponsor-carousel";

import { HeroSection } from "@/components/home/HeroSection";
import { TrackRecordSection } from "@/components/home/TrackRecordSection";
import { AboutSection } from "@/components/home/AboutSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { SectionHeader } from "@/components/home/SectionHeader";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <TrackRecordSection />

      <AboutSection />

      <ScrollReveal>
        <section
          id="sponsors"
          aria-labelledby="sponsors-heading"
          className="section-y w-full border-y border-hairline bg-surface/60"
        >
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader
              id="sponsors-heading"
              eyebrow="Sponsors"
              title="Who has backed our events"
              description="These companies and organizations have sponsored Code4Hope hackathons."
              action={
                <Button asChild variant="secondary">
                  <Link href="/sponsors">
                    Become a sponsor
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              }
            />
          </div>
          <SponsorCarousel />
        </section>
      </ScrollReveal>

      <EventsSection />

      <GallerySection />
    </div>
  );
}
