"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeader } from "@/components/home/SectionHeader";
import { galleryImages } from "@/lib/data/home-data";
import { isRemoteImage } from "@/lib/utils";

export function GallerySection() {
  return (
    <ScrollReveal>
      <section id="gallery" aria-labelledby="gallery-heading" className="section-y w-full">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            id="gallery-heading"
            eyebrow="Gallery"
            title="From our events"
            description="Workshops, finals, and the people who showed up for them."
            action={
              <Button asChild variant="secondary">
                <Link href="/gallery">
                  Full gallery
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />

          {/* Mobile: a horizontally swiped, snapping row that bleeds to the
              screen edges, with the next card peeking so the affordance is
              obvious without arrows. From sm up it is the usual grid. */}
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {galleryImages.map((image) => (
              <li key={image.src} className="w-[78%] shrink-0 snap-start sm:w-auto sm:shrink">
                <Link
                  href="/gallery"
                  className="group block rounded-2xl"
                >
                  <figure>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface outline outline-1 -outline-offset-1 outline-black/10">
                      <Image
                        src={image.src}
                        unoptimized={isRemoteImage(image.src)}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-opacity duration-150 group-hover:opacity-90"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <span className="block font-medium text-ink underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:decoration-ink">
                        {image.alt}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-slate line-clamp-3">
                        {image.caption}
                      </span>
                    </figcaption>
                  </figure>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </ScrollReveal>
  );
}
