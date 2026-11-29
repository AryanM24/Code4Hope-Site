"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { upcomingEvents } from "@/lib/data/home-data";

const EASE = [0.22, 1, 0.36, 1] as const;

// The hero enters once on load: each block fades and rises 8px, 60ms apart.
const item = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export function HeroSection() {
  const nextEvent = [...upcomingEvents]
    .filter((event) => !event.isOver)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[560px] w-full items-center overflow-hidden bg-ink md:min-h-[640px]"
    >
      {/* Real event photo: finalists at the Code4Hope '25 finals. */}
      <Image
        src="/c4h2025round2.JPG"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[center_70%]"
        priority
      />
      {/* Neutral scrim. Darker on the text side so the copy stays readable
          on any crop, lighter on the right so the room still shows. */}
      <div className="absolute inset-0 -z-10 bg-black/60 md:bg-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/55 md:to-black/20" />

      <div className="container relative mx-auto px-4 py-24 md:px-6 md:py-32">
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        >
          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
          >
            Hackathons for high school students, run by students
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-lg leading-8 text-white/80"
          >
            Code4Hope is a student-run nonprofit. Since August 2024 we&apos;ve run four
            hackathons, online and at the Microsoft office in Times Square. Events are open to
            any experience level, and proceeds go to charitable organizations.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-ink hover:bg-white/90">
              <Link href="/events">
                See upcoming events
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:border-white/60 hover:bg-white/10"
            >
              <Link href="/about">About Code4Hope</Link>
            </Button>
          </motion.div>

          {nextEvent ? (
            <motion.p variants={item} className="mt-6 text-sm text-white/75">
              <Link
                href={nextEvent.link}
                className="group inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" aria-hidden="true" />
                <span>
                  <span className="font-medium text-white">Next up:</span> {nextEvent.title},{" "}
                  {nextEvent.date}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.p>
          ) : null}
        </motion.div>
      </div>

      <p className="absolute bottom-4 right-4 hidden text-xs text-white/60 md:block md:right-6">
        Code4Hope &apos;25 finals, Microsoft office, Times Square
      </p>
    </section>
  );
}
