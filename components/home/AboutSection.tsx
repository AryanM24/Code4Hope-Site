"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import ImageCarousel from "@/components/heroimagescarousel";

export function AboutSection() {
  return (
    <ScrollReveal>
      <section id="about" aria-labelledby="about-heading" className="section-y w-full">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="eyebrow">About</p>
              <h2 id="about-heading" className="section-heading mt-3">
                A weekend, a team, and a real problem to work on
              </h2>
              <div className="mt-6 space-y-4">
                <p className="section-copy">
                  Code4Hope is a student-run nonprofit, fiscally sponsored by The Hack Foundation
                  (Hack Club). We organize hackathons where high school students form teams, pick
                  a problem in areas like health, education, sustainability, or finance, and build
                  something that tackles it.
                </p>
                <p className="section-copy">
                  You don&apos;t need to have competed before. Our events are open to any
                  experience level, past ones have included workshops and mentoring from people
                  who work in tech, and proceeds go to charitable organizations.
                </p>
              </div>

              <Button asChild className="mt-8">
                <Link href="/about">
                  How Code4Hope started
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="hidden md:block lg:col-span-6">
              <ImageCarousel />
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
