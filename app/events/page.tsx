"use client";

import { Suspense, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/home/SectionHeader";
import { X, ExternalLink, Search, CalendarDays, MapPin, Users, Monitor } from "lucide-react";

import c4h2025 from "@/public/c4h25-cover.png";
import c4hxdivergent from "@/public/c4hxdivergent.png";
import impactx25Cover from "@/public/impactx25-cover.png";
import impactx27Cover from "@/public/impactx27-cover.png";
import { isRemoteImage } from "@/lib/utils";

// Motion tokens shared by everything on this page.
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// --- Types ---
type EventLink = { name: string; url: string; type: "primary" | "secondary" };
type Round = { name: string; startDate: string; endDate: string };

interface EventType {
  id: string;
  name: string;
  status: "Upcoming" | "Completed";
  startDate?: string;
  endDate?: string;
  rounds?: Round[];
  format: "Virtual" | "In person" | "Hybrid";
  location?: string;
  participants?: string;
  tagline: string;
  cardDescription: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logo: any;
  fullDescription: string;
  prizes: { tier: string; value: string }[];
  judges?: { name: string; title: string; image: string }[];
  schedule?: { time: string; event: string }[];
  sponsors: { name: string; logo: string }[];
  links?: EventLink[];
  faq: { question: string; answer: string }[];
  videoEmbed?: string;
}

const events: EventType[] = [
  {
    id: "impactx-27",
    name: "ImpactX'27",
    status: "Upcoming",
    startDate: "2027-07-23",
    endDate: "2027-07-25",
    format: "Virtual",
    tagline: "The third ImpactX, and the first one held in the summer.",
    cardDescription:
      "The third ImpactX runs online over the weekend of July 23 to 25, 2027. High school students from anywhere can build projects in sustainability, education, or health and wellness.",
    logo: impactx27Cover,
    fullDescription:
      "ImpactX'27 is the third ImpactX, following ImpactX'24 and ImpactX'25. It's fully virtual and open to high school students at any experience level, wherever they live. Over one weekend, participants build projects aimed at real problems in three tracks: sustainability, education, and health and wellness. We'll announce prizes, judges, and registration ahead of the event, and updates go out in our Discord.",
    prizes: [
      { tier: "1st Best Overall Hack", value: "The best overall hack submitted to ImpactX 2027." },
      { tier: "2nd Best Overall Hack", value: "The second best overall hack submitted to ImpactX 2027." },
      { tier: "3rd Best Overall Hack", value: "The third best overall hack submitted to ImpactX 2027." },
      { tier: "Sustainability Track Prize", value: "The best project submitted for the Sustainability Track." },
      { tier: "Education Track Prize", value: "The best project submitted for the Education Track." },
      { tier: "Health and Wellness Prize", value: "The best project submitted for the Health and Wellness Track." },
    ],
    sponsors: [],
    links: [{ name: "Join Discord", url: "https://discord.gg/hu8e25c6cy", type: "primary" }],
    faq: [
      {
        question: "When does registration open?",
        answer: "Not yet. We'll share registration details ahead of the event. Join the Discord to hear when it opens.",
      },
      {
        question: "Is it virtual?",
        answer: "Yes. ImpactX'27 is fully remote, so you can take part from anywhere in the world.",
      },
      {
        question: "What are the tracks?",
        answer: "Sustainability, Education, and Health and Wellness so far. We may add more before the event.",
      },
    ],
  },
  {
    id: "impactx-25",
    name: "ImpactX'25",
    status: "Completed",
    startDate: "2025-12-05",
    endDate: "2025-12-07",
    format: "Virtual",
    tagline: "The second ImpactX, held online in December 2025.",
    cardDescription:
      "The second ImpactX, held online December 5 to 7, 2025. Participants from around the world built technology aimed at social issues in sustainability, education, and health and wellness.",
    logo: impactx25Cover,
    fullDescription:
      "ImpactX'25 was the second ImpactX, a year after our first hackathon, ImpactX'24. It ran fully online from December 5 to 7, 2025, and again asked participants from around the world to build technology that addresses social issues. Projects competed for three overall prizes and three track prizes in sustainability, education, and health and wellness. AidSnap sponsored the event, and the event page is on Devpost.",
    prizes: [
      { tier: "1st Best Overall Hack", value: "The best overall hack submitted to ImpactX 2025." },
      { tier: "2nd Best Overall Hack", value: "The second best overall hack submitted to ImpactX 2025." },
      { tier: "3rd Best Overall Hack", value: "The third best overall hack submitted to ImpactX 2025." },
      { tier: "Sustainability Track Prize", value: "The best project submitted for the Sustainability Track." },
      { tier: "Education Track Prize", value: "The best project submitted for the Education Track." },
      { tier: "Health and Wellness Prize", value: "The best project submitted for the Health and Wellness Track." },
    ],
    sponsors: [{ name: "AidSnap", logo: "https://www.aidsnap.com/logo2.png?height=32&width=120&text=AidSnap+Logo" }],
    links: [
      { name: "Join Discord", url: "https://discord.gg/hu8e25c6cy", type: "primary" },
      { name: "Event page", url: "https://impactx2025.devpost.com/", type: "secondary" },
    ],
    faq: [
      {
        question: "Was ImpactX'25 virtual?",
        answer: "Yes. It was a fully remote hackathon, open to participants worldwide.",
      },
      {
        question: "What were the tracks?",
        answer:
          "Sustainability, Education, and Health and Wellness. Each track had its own prize, alongside the 1st, 2nd, and 3rd Best Overall Hack awards.",
      },
      {
        question: "Where can I find the event page?",
        answer: "On Devpost, at impactx2025.devpost.com.",
      },
    ],
    videoEmbed: "https://www.youtube.com/embed/IOVV4TnVN-Y",
  },
  {
    id: "divergent-c4h-2025",
    name: "Divergent Teams and Code4Hope Hackathon 2025",
    status: "Completed",
    startDate: "2025-11-11",
    endDate: "2025-11-11",
    format: "In person",
    location: "Microsoft Office, New York City",
    participants: "125 students",
    tagline: "A one-day, in-person hackathon at the Microsoft Office in New York City.",
    cardDescription:
      "A one-day hackathon we co-hosted with Divergent Teams at the Microsoft Office in New York City. 125 students built projects in health and wellness, education, and sustainability.",
    logo: c4hxdivergent,
    fullDescription:
      "On November 11, 2025, Code4Hope and Divergent Teams co-hosted a one-day hackathon at the Microsoft Office in New York City, and 125 students took part. Every project fit one of three categories: health and wellness, education, or sustainability. Students worked alone or in teams of up to 4, and they could pick whatever format suited the idea, from games to presentations to documents. Directors and volunteers mentored teams through the day, and breakfast and lunch were provided. The day ended with every participant and team presenting their project to the judges.",
    prizes: [{ tier: "Prizes", value: "Prizes and awards were given to the winning participants at the event." }],
    sponsors: [{ name: "Code4Hope", logo: "/c4hlogo_black.PNG" }],
    links: [{ name: "Event website", url: "https://divergentteams.org/newyork-hackathon/#", type: "primary" }],
    faq: [
      {
        question: "When did this event take place?",
        answer: "November 11, 2025, at the Microsoft Office in New York City.",
      },
      {
        question: "What categories did projects focus on?",
        answer: "Each project fit one of three categories: health and wellness, education, or sustainability.",
      },
      {
        question: "How were teams set up?",
        answer: "Participants could work on their own or in groups of up to 4.",
      },
      {
        question: "Was food provided?",
        answer: "Yes, breakfast and lunch for all 125 participants.",
      },
      {
        question: "Who organized it?",
        answer:
          "Divergent Teams and Code4Hope co-hosted it. Directors and volunteers mentored participants throughout the day.",
      },
    ],
  },
  {
    id: "c4h-2025",
    name: "Code4Hope Hackathon 2025",
    status: "Completed",
    rounds: [
      { name: "Round 1 (Online)", startDate: "2025-06-27", endDate: "2025-06-29" },
      { name: "Round 2 (In-Person)", startDate: "2025-07-10", endDate: "2025-07-10" },
    ],
    format: "Hybrid",
    location: "Online, then Microsoft Office in Times Square, NYC",
    tagline: "Our first hybrid hackathon: an online round, then in-person finals in Times Square.",
    cardDescription:
      "A two-round hackathon. Teams built online over a weekend in June 2025, then finalists pitched in person at the Microsoft Office in Times Square. Each team solved a challenge for a fictional company in sustainability, health, education, or finance.",
    logo: c4h2025,
    fullDescription:
      "Code4Hope Hackathon 2025 was our first hybrid hackathon, run in two rounds. Round 1 was a 3-day virtual hackathon from June 27 to 29, 2025, where every registered team competed remotely. The top 12 teams moved on to Round 2, in-person finals on July 10 at the Microsoft Office in Times Square, NYC, where they pitched their projects live to a panel of judges. Each team was assigned a fictional company and built a solution for it in one of four tracks: sustainability, health, education, or finance. Across both rounds, participants had access to mentorship and workshops from industry professionals.",
    prizes: [
      {
        tier: "1st Place (Round 2)",
        value: "Beats Studio Buds Plus (4), 1 year Nord Security Bundle (4), Flatlogic AI Generator (4)",
      },
      { tier: "2nd Place (Round 2)", value: "$25 Amazon Gift Card (4), 1 year Nord Security Bundle (4)" },
      { tier: "3rd Place (Round 2)", value: "$15 Amazon Gift Card (4), AOPS Coupons (4)" },
      { tier: "Round 1: Top 12 Finalists", value: "The 12 teams that advanced to Round 2 of Code4Hope 2025" },
    ],
    judges: [
      { name: "Rajesh Mittal", title: "Customer Success Leader at Microsoft", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/226/841/datas/large.png" },
      { name: "Harpreet Kaur Chawla", title: "Senior Software Engineer at Amazon", image: "https://d2dmyh35ffsxbl.cloudfront.net/assets/defaults/no-avatar-100-b164b29ca37cbce6b6dbcf4d61d40ba7a3081dfd121a32e2a773eb8f018f0a1f.png" },
      { name: "Nitin Kumar", title: "Director of Data Science at Marriott International", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/486/971/datas/large.png" },
      { name: "Vipin Kataria", title: "Lead Architect at Picarro", image: "https://lh3.googleusercontent.com/a/ACg8ocJ6BUj03xe-PuFJUuL3HIMkqLOc4jUYhm_EDnrWryadE-onCZzM=s96-c?type=normal" },
      { name: "Ahmed Ibrahim", title: "Technical Staff at OpenAI", image: "https://d2dmyh35ffsxbl.cloudfront.net/assets/defaults/no-avatar-100-b164b29ca37cbce6b6dbcf4d61d40ba7a3081dfd121a32e2a773eb8f018f0a1f.png" },
      { name: "Louis Demeslay", title: "CTO at Zealy", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/521/315/datas/large.png" },
      { name: "Anand Desai", title: "Senior Software Engineer at Microsoft", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/488/497/datas/large.png" },
      { name: "Prankur Gupta", title: "Software Engineer at Meta", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/486/972/datas/large.png" },
      { name: "Sakshi Gupta", title: "Software Engineer at Harvey AI", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/486/973/datas/large.png" },
      { name: "Sachin Telalwar", title: "Senior Software Engineer at Zocdoc", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/511/029/datas/large.png" },
      { name: "Shaghayegh Moradirad", title: "Software Engineer at LinkedIn", image: "https://d112y698adiu2z.cloudfront.net/photos/production/judge_photos/003/517/669/datas/large.png" },
    ],
    sponsors: [
      { name: "AOPS", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzXGyPxZeamAT_wi52xpGLJIlZnkIFCTSO0A&s" },
      { name: "Gradescout", logo: "https://media.licdn.com/dms/image/v2/C4E0BAQHUzfo8Dps0LQ/company-logo_200_200/company-logo_200_200/0/1673745814175?e=2147483647&v=beta&t=6RQfGMfn-iIs0QocOv_TYlpHQM8LmyZBN03OMeJx-Kc" },
      { name: "Nord Security", logo: "https://ml-eu.globenewswire.com/Resource/Download/1b17f25b-6152-4d92-9b81-8ef247a4c54c" },
      { name: "Flatlogic", logo: "https://avatars.githubusercontent.com/u/8533408?s=280&v=4" },
      { name: "The Python Lab", logo: "https://s3.amazonaws.com/challengepost/sponsors/logos/000/038/291/highres/DALL%C2%B7E_2024-12-04_16.13.32_-_A_modern_and_professional_logo_for_'The_Python_Lab'_incorporating_the_Python_logo_%28a_snake_coiled_into_the_shape_of_a_'P'%29._The_design_features_a_slee.png" },
    ],
    links: [
      { name: "View results", url: "https://docs.google.com/presentation/d/1VByYEq0a-eG6OrIcFkCtOJUKHSuLTiW9lv49HT0WaqI/edit?usp=sharing", type: "primary" },
      { name: "Project gallery", url: "https://impactx-code4hope.devpost.com/project-gallery", type: "primary" },
      { name: "Event page", url: "https://impactx-code4hope.devpost.com/", type: "secondary" },
    ],
    faq: [
      { question: "Who could participate?", answer: "Any current high school student, from any country." },
      {
        question: "Was it free?",
        answer: "There was a $5 registration fee, which could be paid through the donation portal.",
      },
      { question: "How big could teams be?", answer: "Up to 4 members." },
    ],
    videoEmbed: "https://www.youtube.com/embed/eopsGRpNrVY",
  },
  {
    id: "impactx-24",
    name: "ImpactX'24",
    status: "Completed",
    startDate: "2024-12-13",
    endDate: "2024-12-15",
    format: "Virtual",
    participants: "130+ participants",
    tagline: "Our first hackathon, held online in December 2024.",
    cardDescription:
      "Code4Hope's first hackathon. More than 130 participants from around the world competed online for over $25,000 in prizes.",
    logo: "https://d112y698adiu2z.cloudfront.net/photos/production/challenge_thumbnails/003/071/021/datas/medium_square.png?height=400&width=400",
    fullDescription:
      "ImpactX'24 was Code4Hope's first hackathon, held online in December 2024. More than 130 participants from around the world built technology that addressed social issues, competing for over $25,000 in prizes from a range of tech industry sponsors. Projects were submitted on Devpost, and after submissions closed, participants voted for a Public Choice Award.",
    prizes: [
      { tier: "1st Best Overall Hack", value: "The best overall hack submitted to ImpactX 2024." },
      { tier: "2nd Best Overall Hack", value: "The second best overall hack submitted to ImpactX 2024." },
      { tier: "3rd Best Overall Hack", value: "The third best overall hack submitted to ImpactX 2024." },
      { tier: "Sustainability Track Prize", value: "The best project submitted for the Sustainability Track." },
      { tier: "Education Track Prize", value: "The best project submitted for the Education Track." },
      { tier: "Health and Wellness Prize", value: "The best project submitted for the Health and Wellness Track." },
      {
        tier: "Public Choice Award",
        value: "After submissions ended, participants voted for their favorite project through a Google Form sent out by email.",
      },
    ],
    sponsors: [],
    links: [
      { name: "View results", url: "https://docs.google.com/presentation/d/1VByYEq0a-eG6OrIcFkCtOJUKHSuLTiW9lv49HT0WaqI/edit?usp=sharing", type: "primary" },
      { name: "Project gallery", url: "https://impactx-code4hope.devpost.com/project-gallery", type: "primary" },
      { name: "Event page", url: "https://impactx-code4hope.devpost.com/", type: "secondary" },
    ],
    faq: [
      { question: "Where were projects submitted?", answer: "On our Devpost page." },
      { question: "Was it virtual?", answer: "Yes, ImpactX'24 was a fully remote, virtual hackathon." },
    ],
    videoEmbed: "https://www.youtube.com/embed/EB9dBGkqFoc",
  },
];

// --- Date helpers ---
// Dates are stored as YYYY-MM-DD, so read and print them in UTC so a
// viewer's timezone can't shift the day or month.
function formatEventDate(start: string, end: string, month: "short" | "long" = "short") {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const monthOf = (d: Date) => d.toLocaleString("en-US", { month, timeZone: "UTC" });
  const year = endDate.getUTCFullYear();

  if (start === end) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}, ${year}`;
  }
  if (monthOf(startDate) === monthOf(endDate)) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}–${endDate.getUTCDate()}, ${year}`;
  }
  return `${monthOf(startDate)} ${startDate.getUTCDate()} – ${monthOf(endDate)} ${endDate.getUTCDate()}, ${year}`;
}

function EventDates({ event, className = "" }: { event: EventType; className?: string }) {
  if (event.rounds) {
    return (
      <ul className={`space-y-1 ${className}`}>
        {event.rounds.map((r) => (
          <li key={r.name}>
            <span className="text-slate">{r.name}:</span> {formatEventDate(r.startDate, r.endDate)}
          </li>
        ))}
      </ul>
    );
  }
  if (event.startDate && event.endDate) {
    return <p className={className}>{formatEventDate(event.startDate, event.endDate)}</p>;
  }
  return null;
}

// Facts list used on cards and in the modal: when, how, where, how many.
function EventFacts({ event }: { event: EventType }) {
  const rows = [
    { label: "Date", Icon: CalendarDays, value: <EventDates event={event} /> },
    { label: "Format", Icon: Monitor, value: event.format },
    event.location ? { label: "Location", Icon: MapPin, value: event.location } : null,
    event.participants ? { label: "Participants", Icon: Users, value: event.participants } : null,
  ].filter((row): row is NonNullable<typeof row> => row !== null);

  return (
    <dl className="grid gap-2 text-sm text-ink">
      {rows.map(({ label, Icon, value }) => (
        <div key={label} className="flex gap-2">
          <dt className="sr-only">{label}</dt>
          <Icon aria-hidden className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate" strokeWidth={1.5} />
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// --- Featured upcoming event ---
function FeaturedEvent({ event, onDetails }: { event: EventType; onDetails: (event: EventType) => void }) {
  const discord = event.links?.find((l) => l.url.includes("discord"));
  const tracks = event.prizes
    .filter((p) => /Track Prize|Wellness Prize/.test(p.tier))
    .map((p) => p.tier.replace(/ (Track )?Prize$/, ""));

  return (
    <article
      aria-labelledby={`${event.id}-title`}
      className="overflow-hidden rounded-3xl border border-hairline bg-canvas"
    >
      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative aspect-[4/3] bg-surface md:aspect-auto">
          <Image
            src={event.logo}
            unoptimized={isRemoteImage(event.logo)}
            alt={`${event.name} cover`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-contain p-8"
          />
        </div>
        <div className="flex flex-col gap-6 p-6 md:p-10">
          <div className="space-y-3">
            <h3 id={`${event.id}-title`} className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {event.name}
            </h3>
            {event.startDate && event.endDate && (
              <p className="text-xl text-ink tabular-nums md:text-2xl">
                {formatEventDate(event.startDate, event.endDate, "long")}
              </p>
            )}
          </div>

          <p className="max-w-prose text-base leading-relaxed text-slate">{event.cardDescription}</p>

          <dl className="grid gap-4 border-t border-hairline pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-slate">Format</dt>
              <dd className="mt-1 text-ink">Fully virtual</dd>
            </div>
            <div>
              <dt className="text-slate">Who can join</dt>
              <dd className="mt-1 text-ink">High school students, any experience level</dd>
            </div>
            <div>
              <dt className="text-slate">Tracks</dt>
              <dd className="mt-1 text-ink">{tracks.join(", ")}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row">
            {discord && (
              <Button asChild size="lg">
                <a href={discord.url} target="_blank" rel="noopener noreferrer">
                  Get updates on Discord
                  <ExternalLink aria-hidden strokeWidth={1.5} />
                </a>
              </Button>
            )}
            <Button variant="secondary" size="lg" onClick={() => onDetails(event)}>
              Event details
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- Past event card ---
function EventCard({ event, onLearnMore }: { event: EventType; onLearnMore: (event: EventType) => void }) {
  return (
    <article
      aria-labelledby={`${event.id}-title`}
      className="overflow-hidden rounded-2xl border border-hairline bg-canvas transition-colors duration-150 hover:border-stone"
    >
      <div className="flex flex-col md:flex-row">
        <div className="relative flex h-48 w-full flex-shrink-0 items-center justify-center bg-surface md:h-auto md:min-h-[13rem] md:w-52">
          <Image
            src={event.logo}
            unoptimized={isRemoteImage(event.logo)}
            alt={`${event.name} logo`}
            width={200}
            height={200}
            className="max-h-full max-w-full object-contain p-4"
          />
        </div>
        <div className="flex flex-grow flex-col gap-4 p-5 md:p-6">
          <div className="space-y-1">
            <h3 id={`${event.id}-title`} className="text-lg font-semibold text-ink md:text-xl">
              {event.name}
            </h3>
            <p className="text-sm text-slate">{event.tagline}</p>
          </div>
          <EventFacts event={event} />
          <p className="text-sm leading-relaxed text-slate">{event.cardDescription}</p>
          <div className="mt-auto">
            <Button variant="secondary" size="sm" onClick={() => onLearnMore(event)}>
              Read more<span className="sr-only"> about {event.name}</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

// --- Dialog behaviour: Escape closes, focus moves in and stays in, body scroll locks ---
function useDialog(onClose: () => void) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  return { dialogRef, closeRef };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 text-lg font-semibold text-ink">{children}</h3>;
}

// --- Event detail modal ---
function EventDetailModal({ event, onClose }: { event: EventType; onClose: () => void }) {
  const { dialogRef, closeRef } = useDialog(onClose);
  const titleId = useId();
  const descId = useId();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
      exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={{ opacity: 0, y: 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
        exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.15, ease: EASE_OUT } }}
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline p-5 md:p-6">
          <div className="min-w-0 space-y-2">
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {event.name}
            </h2>
            <EventDates event={event} className="text-sm text-ink tabular-nums md:text-base" />
            <p id={descId} className="text-sm text-slate md:text-base">
              {event.tagline}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${event.name} details`}
            className="-mr-2 -mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-slate transition-colors duration-150 hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
          >
            <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 gap-8 p-5 md:p-6 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              {event.videoEmbed && (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface">
                  <iframe
                    src={event.videoEmbed}
                    title={`${event.name} video`}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              )}

              <section>
                <SectionHeading>About</SectionHeading>
                <p className="text-sm leading-relaxed text-slate md:text-base">{event.fullDescription}</p>
              </section>

              {event.links && event.links.length > 0 && (
                <section>
                  <SectionHeading>Links</SectionHeading>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {event.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2 md:text-base ${
                          link.type === "primary"
                            ? "bg-primary text-primary-foreground hover:bg-charcoal"
                            : "border border-hairline bg-canvas text-ink hover:bg-surface"
                        }`}
                      >
                        <span>
                          {link.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                        <ExternalLink aria-hidden size={16} strokeWidth={1.5} className="flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {event.schedule && event.schedule.length > 0 && (
                <section>
                  <SectionHeading>Schedule</SectionHeading>
                  <div className="space-y-3">
                    {event.schedule.map((item) => (
                      <div key={item.event} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <div className="text-sm font-medium text-ink sm:min-w-[140px]">{item.time}</div>
                        <div className="text-sm text-slate sm:text-base">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {event.faq.length > 0 && (
                <section>
                  <SectionHeading>FAQ</SectionHeading>
                  <dl className="space-y-4">
                    {event.faq.map((item) => (
                      <div key={item.question} className="space-y-1">
                        <dt className="text-sm font-medium text-ink md:text-base">{item.question}</dt>
                        <dd className="text-sm leading-relaxed text-slate">{item.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6 lg:col-span-1">
              <section className="rounded-xl border border-hairline p-4">
                <h3 className="mb-3 text-base font-semibold text-ink">At a glance</h3>
                <EventFacts event={event} />
              </section>

              {event.prizes.length > 0 && (
                <section className="rounded-xl bg-surface p-4">
                  <h3 className="mb-3 text-base font-semibold text-ink">Prizes</h3>
                  <ul className="space-y-3">
                    {event.prizes.map((p) => (
                      <li key={p.tier} className="space-y-1">
                        <div className="text-sm font-medium text-ink">{p.tier}</div>
                        <div className="text-xs leading-relaxed text-slate">{p.value}</div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {event.judges && event.judges.length > 0 && (
                <section>
                  <h3 className="mb-3 text-base font-semibold text-ink">Judges</h3>
                  <ul className="space-y-3">
                    {event.judges.map((j) => (
                      <li key={j.name} className="flex items-center gap-3">
                        <Image
                          src={j.image}
                          unoptimized={isRemoteImage(j.image)}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 flex-shrink-0 rounded-full bg-surface object-cover outline outline-1 -outline-offset-1 outline-black/10"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-ink">{j.name}</p>
                          <p className="text-xs leading-snug text-slate">{j.title}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {event.sponsors.length > 0 && (
                <section>
                  <h3 className="mb-3 text-base font-semibold text-ink">Sponsors</h3>
                  <ul className="space-y-3">
                    {event.sponsors.map((s) => (
                      <li key={s.name} className="flex items-center gap-3">
                        <div className="relative h-10 w-10 flex-shrink-0">
                          <Image
                            src={s.logo}
                            unoptimized={isRemoteImage(s.logo)}
                            alt=""
                            fill
                            sizes="40px"
                            className="object-contain"
                          />
                        </div>
                        <span className="text-sm text-ink">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Old links to the event before it moved to summer 2027 still resolve.
function resolveEventId(rawId: string | null) {
  return rawId === "impactx-26" ? "impactx-27" : rawId;
}

function EventsPageContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState<EventType | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const upcomingEvent = events.find((e) => e.status === "Upcoming");
  const pastEvents = useMemo(() => events.filter((e) => e.status === "Completed"), []);

  const eventTypes = useMemo(() => {
    const types = new Set(
      pastEvents.map((event) => {
        const cleanedName = event.name.replace(/'\d{2}$| \d{4}$/, "");
        // Group every Code4Hope Hackathon under one tab
        if (cleanedName.includes("Code4Hope Hackathon")) return "Code4Hope Hackathon";
        return cleanedName;
      })
    );
    return ["All", "ImpactX", ...Array.from(types).filter((t) => t !== "ImpactX")];
  }, [pastEvents]);

  const filteredEvents = useMemo(() => {
    let result = pastEvents;
    if (activeTab !== "All") {
      result = result.filter((event) => event.name.includes(activeTab));
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (event) =>
          event.name.toLowerCase().includes(query) ||
          event.tagline.toLowerCase().includes(query) ||
          event.cardDescription.toLowerCase().includes(query) ||
          event.fullDescription.toLowerCase().includes(query)
      );
    }
    return result;
  }, [activeTab, searchQuery, pastEvents]);

  // Handle URL-based modal opening
  useEffect(() => {
    const rawId = searchParams.get("event");
    // Old links to the event before it moved to summer 2027 still resolve.
    const eventId = rawId === "impactx-26" ? "impactx-27" : rawId;
    if (eventId) {
      const event = events.find((e) => e.id === eventId);
      if (event) {
        setSelectedEvent(event);
      }
    } else {
      setSelectedEvent(null);
    }
  }, [searchParams]);

  const handleLearnMore = (event: EventType) => {
    const url = new URL(window.location.href);
    url.searchParams.set("event", event.id);
    window.history.pushState({}, "", url.toString());
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("event");
    window.history.pushState({}, "", url.toString());
    setSelectedEvent(null);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const eventId = resolveEventId(new URLSearchParams(window.location.search).get("event"));
      setSelectedEvent(eventId ? events.find((e) => e.id === eventId) ?? null : null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const resetFilters = () => {
    setActiveTab("All");
    setSearchQuery("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {selectedEvent && (
          <EventDetailModal key={selectedEvent.id} event={selectedEvent} onClose={handleCloseModal} />
        )}
      </AnimatePresence>

      <div className="flex min-h-screen flex-col">
        <main className="flex-grow">
          {/* Page header */}
          <section className="pb-12 pt-20 md:pb-16 md:pt-24">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="container mx-auto max-w-3xl px-4 text-center"
            >
              <h1 className="mb-6 text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
                Events
              </h1>
              <p className="text-lg text-slate">
                Hackathons for high school students, from our first in December 2024 to the next one in July 2027.
              </p>
            </motion.div>
          </section>

          {/* Next event */}
          {upcomingEvent && (
            <section aria-labelledby="next-event-heading" className="pb-16 md:pb-24">
              <div className="container mx-auto max-w-5xl px-4">
                <SectionHeader id="next-event-heading" title="Next event" className="mb-8 md:mb-8" />
                <FeaturedEvent event={upcomingEvent} onDetails={handleLearnMore} />
              </div>
            </section>
          )}

          {/* Past events */}
          <section aria-labelledby="past-events-heading" className="pb-20 md:pb-24">
            <div className="container mx-auto max-w-5xl px-4">
              <SectionHeader
                id="past-events-heading"
                title="Past events"
                description="Every hackathon we've run so far, with dates, format, and where each one happened."
                className="mb-8 md:mb-8"
              />

              <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by event series">
                  {eventTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setActiveTab(type)}
                      aria-pressed={activeTab === type}
                      className={`h-9 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep ${
                        activeTab === type
                          ? "bg-primary text-primary-foreground"
                          : "border border-hairline bg-canvas text-slate hover:bg-surface hover:text-ink"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <label htmlFor="event-search" className="sr-only">
                    Search past events
                  </label>
                  <Search
                    aria-hidden
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate"
                  />
                  <input
                    id="event-search"
                    type="search"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-9 w-full rounded-full border border-hairline bg-canvas pl-9 pr-4 text-sm text-ink placeholder:text-slate focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep"
                  />
                </div>
              </div>

              {filteredEvents.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-hairline py-12 text-center">
                  <h3 className="text-lg font-medium text-ink">No events match that</h3>
                  <p className="mt-1 text-slate">Try a different search or filter.</p>
                  <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
                    Reset filters
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} onLearnMore={handleLearnMore} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}

export default function EventsPage() {
  return (
    <Suspense>
      <EventsPageContent />
    </Suspense>
  );
}
