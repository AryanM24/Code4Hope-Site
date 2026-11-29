"use client";

import Link from "next/link";
import { ORG } from "@/lib/seo"
import { ArrowRight, ArrowUpRight, CalendarDays, FileText, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";

const resources = [
  {
    href: "https://docs.code4hope.net/",
    Icon: FileText,
    label: "Documentation",
    description: "How Code4Hope works, in more detail than fits on this site",
    external: true,
  },
  {
    href: "https://docs.code4hope.net/get-started/join",
    Icon: UserPlus,
    label: "Join the team",
    description: "Apply to help run our events",
    external: true,
  },
  {
    href: "/events",
    Icon: CalendarDays,
    label: "Upcoming events",
    description: "Dates, formats, and registration",
    external: false,
  },
];

export function JoinSection() {
  return (
    <ScrollReveal>
      <section className="section-y w-full" aria-labelledby="join-heading">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-hairline lg:grid-cols-5">
            <div className="flex flex-col justify-center bg-ink p-8 md:p-12 lg:col-span-2">
              <h2 id="join-heading" className="text-3xl font-semibold text-white">
                Join Code4Hope
              </h2>
              <p className="mt-4 text-lg leading-8 text-white/75">
                Our Discord is the quickest way to hear about new events and to talk with the
                students who run them.
              </p>
              <div className="mt-8">
                <Button asChild className="bg-white text-ink hover:bg-white/90">
                  <a href={ORG.discordUrl} target="_blank" rel="noopener noreferrer">
                    Join the Discord
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="bg-canvas p-8 md:p-12 lg:col-span-3">
              <h3 className="text-2xl font-semibold text-ink">Other ways in</h3>
              <p className="mt-3 leading-7 text-slate">
                Read up on how we run things, apply to the team, or find an event to sign up for.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {resources.map(({ href, Icon, label, description, external }) => {
                  const content = (
                    <>
                      <Icon className="h-5 w-5 text-slate" strokeWidth={1.75} aria-hidden="true" />
                      <span className="mt-4 block font-semibold text-ink">{label}</span>
                      <span className="mt-1 block text-sm leading-6 text-slate">{description}</span>
                      <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-ink">
                        {external ? "Open" : "View"}
                        {external ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </>
                  );
                  const className =
                    "flex h-full flex-col rounded-2xl border border-hairline bg-canvas p-5 transition-colors duration-150 hover:border-stone hover:bg-surface";

                  return (
                    <li key={href}>
                      {external ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                          {content}
                        </a>
                      ) : (
                        <Link href={href} className={className}>
                          {content}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
