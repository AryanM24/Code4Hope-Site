import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { eventHref, formatEventDates, formatMonthYear, nextEvent, pastEvents } from "@/lib/data/events-data";
import { numberWord } from "@/lib/format";
import { ORG } from "@/lib/seo";

// Server-rendered and visible in the HTML from the first paint: the hero is
// the page's largest element, so it has no entrance animation to wait for.
export function HeroSection() {
  const next = nextEvent();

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
        className="object-cover object-[center_70%]"
        preload
        fetchPriority="high"
      />
      {/* Neutral scrim. Darker on the text side so the copy stays readable
          on any crop, lighter on the right so the room still shows. */}
      <div className="absolute inset-0 bg-scrim md:bg-transparent md:bg-gradient-to-r md:from-scrim-heavy md:via-scrim md:to-scrim-light" />

      <div className="container relative mx-auto px-4 py-24 md:px-6 md:py-32">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-inverse sm:text-5xl lg:text-6xl"
          >
            Hackathons for high school students, run by students
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-inverse">
            Code4Hope is a student-run nonprofit. Since {formatMonthYear(ORG.foundingDate)} we&apos;ve run{" "}
            {numberWord(pastEvents().length)} hackathons, online and at the Microsoft office in Times Square. Events are open to
            any experience level, and proceeds go to charitable organizations.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="inverse">
              <Link href="/events">
                See upcoming events
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="inverse-outline">
              <Link href="/about">About Code4Hope</Link>
            </Button>
          </div>

          {next ? (
            <p className="mt-6 text-sm text-inverse">
              <Link
                href={eventHref(next)}
                className="group inline-flex items-center gap-2 rounded-sm underline-offset-4 hover:underline"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden="true" />
                <span>
                  <span className="font-semibold">Next up:</span> {next.name},{" "}
                  {formatEventDates(next, "long")}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </p>
          ) : null}
        </div>
      </div>

      <p className="absolute bottom-4 right-4 hidden rounded-full bg-scrim px-3 py-1 text-xs text-inverse md:block md:right-6">
        Code4Hope &apos;25 finals, Microsoft office, Times Square
      </p>
    </section>
  );
}
