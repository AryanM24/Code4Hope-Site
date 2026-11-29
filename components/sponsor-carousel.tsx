"use client"

import Image from "next/image"
import { isRemoteImage } from "@/lib/utils"

// Sponsors come from the global list defined in lib/utils.ts.
//
// The strip scrolls slowly with a CSS animation. It pauses while hovered or
// while a logo has keyboard focus, and under "reduce motion" it becomes a
// static, wrapped row of logos instead.
const SponsorCarousel = () => {
  const sponsors = globalThis.sponsors || []

  const renderSet = (copy: boolean) =>
    sponsors.map((sponsor) => (
      <li key={`${copy ? "copy-" : ""}${sponsor.name}`} className="shrink-0 px-3">
        <a
          href={sponsor.devpostLink}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={copy ? -1 : undefined}
          className="flex h-24 w-48 items-center justify-center px-4 opacity-80 transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100 md:h-28 md:w-56"
        >
          <Image
            src={sponsor.featuredLogo ?? sponsor.logo}
            unoptimized={isRemoteImage(sponsor.featuredLogo ?? sponsor.logo)}
            alt={copy ? "" : sponsor.name}
            width={200}
            height={100}
            // multiply drops the white boxes baked into JPG/PNG logos so each
            // one floats on the page background.
            className={`max-h-14 w-auto max-w-full object-contain mix-blend-multiply md:max-h-16 ${
              sponsor.invertColors ? "invert" : ""
            }`}
          />
        </a>
      </li>
    ))

  return (
    <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
      <ul
        className="flex w-max animate-marquee [--marquee-duration:60s] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4"
      >
        {renderSet(false)}
        {/* Second copy makes the loop seamless; hidden from assistive tech
            and removed entirely when motion is reduced. */}
        <li aria-hidden="true" className="contents motion-reduce:hidden">
          <ul className="contents">{renderSet(true)}</ul>
        </li>
      </ul>
    </div>
  )
}

export default SponsorCarousel
