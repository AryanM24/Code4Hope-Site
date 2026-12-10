import type { StaticImageData } from "next/image";

import c4h2025Thumbnail from "@/public/c4h2025.png";
import c4h2025 from "@/public/c4h25-cover.png";
import c4hxdivergent from "@/public/c4hxdivergent.png";
import impactx25Cover from "@/public/impactx25-cover.png";
import impactx27Cover from "@/public/impactx27-cover.png";

// Every Code4Hope event shown on /events, newest first, plus the date helpers
// the cards and the detail dialog share.

type IsoDate = `${number}-${number}-${number}`;
type EventLink = { name: string; url: string; type: "primary" | "secondary" };
type Round = { name: string; startDate: IsoDate; endDate: IsoDate };
export type EventLocation =
  | { kind: "virtual" }
  | { kind: "venue"; name: string; locality: string; region: string; country: string };

const timesSquare: EventLocation = {
  kind: "venue",
  name: "Microsoft office, Times Square",
  locality: "New York",
  region: "NY",
  country: "US",
};

export interface EventType {
  id: "impactx-27" | "impactx-25" | "divergent-c4h-2025" | "c4h-2025" | "impactx-24";
  name: string;
  startDate: IsoDate;
  endDate: IsoDate;
  rounds?: Round[];
  format: "Virtual" | "In person" | "Hybrid";
  locations: EventLocation[];
  location?: string;
  participants?: string;
  tagline: string;
  cardDescription: string;
  logo: string | StaticImageData;
  thumbnail?: string | StaticImageData;
  socialImages: string[];
  summary: string;
  profile: string[];
  registrationFeeUsd?: number;
  fullDescription: string;
  prizes: { tier: string; value: string }[];
  judges?: { name: string; title: string; image: string }[];
  schedule?: { time: string; event: string }[];
  sponsors: { name: string; logo: string }[];
  links?: EventLink[];
  faq: { question: string; answer: string }[];
  videoEmbed?: string;
}

export const events: [EventType, ...EventType[]] = [
  {
    id: "impactx-27",
    name: "ImpactX'27",
    locations: [{ kind: "virtual" }],
    socialImages: ["/og-impactx27.png", "/impactx27-cover.png"],
    summary:
      "The third annual ImpactX: a fully virtual summer weekend hackathon open to high school students worldwide, with tracks in sustainability, education, and health and wellness. Prizes, judges, and registration to be announced.",
    profile: [
      "Third annual ImpactX",
      "Tracks: sustainability, education, health and wellness, with more to be announced",
      "Prize categories: 1st, 2nd and 3rd best overall hack, plus one prize per track",
      "Prizes, judges, sponsors, and registration have not been announced yet. Announcements go out on Discord first.",
    ],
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
    locations: [{ kind: "virtual" }],
    thumbnail: "/impactx25-thumbnail.png",
    socialImages: ["/impactx25-cover.png", "/og-image.png"],
    summary:
      "The second annual ImpactX: a global virtual hackathon with tracks in sustainability, education, and health and wellness.",
    profile: [
      "Second annual ImpactX",
      "Prize categories: 1st, 2nd and 3rd best overall hack, plus Sustainability, Education, and Health and Wellness track prizes",
      "Sponsor: AidSnap",
      "Devpost: https://impactx2025.devpost.com/",
    ],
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
    locations: [timesSquare],
    socialImages: ["/c4hxdivergent.png", "/og-image.png"],
    summary:
      "A one-day in-person hackathon co-hosted with Divergent Teams at Microsoft's Times Square office in New York City. Individuals and teams of up to four built projects in health and wellness, education, or sustainability and presented them to judges.",
    profile: [
      "Co-hosted by Divergent Teams and Code4Hope",
      "Categories: health and wellness, education, sustainability. Projects could be games, presentations, documents, or other formats.",
      "Individuals or teams of up to 4. Breakfast and lunch were provided, directors and volunteers mentored throughout the day, and every team presented to judges.",
      "Event site: https://divergentteams.org/newyork-hackathon/",
    ],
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
    startDate: "2025-06-27",
    endDate: "2025-07-10",
    locations: [{ kind: "virtual" }, timesSquare],
    thumbnail: c4h2025Thumbnail,
    socialImages: ["/c4h25-cover.png", "/og-image.png"],
    registrationFeeUsd: 5,
    summary:
      "A two-round hackathon modelled on entrepreneurship competitions. Each team solved a critical problem for a randomly assigned fictional company in one of four tracks: sustainability, health, education, or finance. Round 1 ran online; finalists pitched in person at the Microsoft office in Times Square, New York City.",
    profile: [
      "The top 12 teams from round 1 pitched live to judges at the finals.",
      "Tracks: sustainability, health, education, finance",
      "Eligibility: current high school students from any country",
      "Registration: $5 fee, paid through the donation portal",
      "Teams: individuals or up to 4 members",
      "Sponsors: Art of Problem Solving (AoPS), Gradescout, Nord Security, Flatlogic, The Python Lab",
      "Winners: 1st LingoBuddy, 2nd ClimaGrid, 3rd TheraBot",
      "Devpost: https://impactx-code4hope.devpost.com/",
    ],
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
      { name: "Flatlogic", logo: "/events/flatlogic.png" },
      { name: "The Python Lab", logo: "/events/python-lab.png" },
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
    locations: [{ kind: "virtual" }],
    socialImages: ["/og-image.png"],
    summary:
      "Code4Hope's first hackathon: a virtual, worldwide event with over 130 participants and more than $25,000 in prizes. Students built projects addressing social issues across sustainability, education, and health and wellness.",
    profile: [
      "Code4Hope's first hackathon: 130+ participants, $25,000+ in prizes",
      "Prize categories: top three overall, three track prizes, and a Public Choice Award voted on by participants",
      "Winners: 1st Quare AI, 2nd CourseVerse, 3rd PayWell",
      "Projects were submitted on Devpost: https://impactx-code4hope.devpost.com/",
    ],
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

export function formatMonthYear(iso: string) {
  return new Date(iso).toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

export function formatEventDate(start: string, end: string, month: "short" | "long" = "short") {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const monthOf = (d: Date) => d.toLocaleString("en-US", { month, timeZone: "UTC" });
  const startYear = startDate.getUTCFullYear();
  const endYear = endDate.getUTCFullYear();

  if (start === end) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}, ${endYear}`;
  }
  if (startYear !== endYear) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}, ${startYear} – ${monthOf(endDate)} ${endDate.getUTCDate()}, ${endYear}`;
  }
  if (startDate.getUTCMonth() === endDate.getUTCMonth()) {
    return `${monthOf(startDate)} ${startDate.getUTCDate()}–${endDate.getUTCDate()}, ${endYear}`;
  }
  return `${monthOf(startDate)} ${startDate.getUTCDate()} – ${monthOf(endDate)} ${endDate.getUTCDate()}, ${endYear}`;
}

export function formatEventDates(event: EventType, month: "short" | "long" = "short") {
  if (event.rounds) return event.rounds.map((round) => formatEventDate(round.startDate, round.endDate, month)).join(" and ");
  return formatEventDate(event.startDate, event.endDate, month);
}

const today = () => new Date().toISOString().slice(0, 10);

export function isUpcoming(event: EventType, on: string = today()) {
  return event.endDate >= on;
}

export function validateEvents(list: readonly EventType[]) {
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const event of list) {
    if (ids.has(event.id)) problems.push(`${event.id}: duplicate id`);
    ids.add(event.id);
    const dates = [event.startDate, event.endDate, ...(event.rounds ?? []).flatMap((r) => [r.startDate, r.endDate])];
    for (const date of dates) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date) {
        problems.push(`${event.id}: ${date} is not a real YYYY-MM-DD date`);
      }
    }
    if (event.endDate < event.startDate) problems.push(`${event.id}: endDate is before startDate`);
    for (const round of event.rounds ?? []) {
      if (round.endDate < round.startDate) problems.push(`${event.id}: ${round.name} ends before it starts`);
      if (round.startDate < event.startDate || round.endDate > event.endDate) {
        problems.push(`${event.id}: ${round.name} falls outside ${event.startDate}..${event.endDate}`);
      }
    }
    if (event.locations.length === 0) problems.push(`${event.id}: needs at least one location`);
    if (event.socialImages.length === 0) problems.push(`${event.id}: needs at least one social image`);
  }
  list.forEach((event, index) => {
    const newer = list[index - 1];
    if (newer && event.startDate > newer.startDate) problems.push(`${event.id}: events must be listed newest first`);
  });
  if (problems.length > 0) throw new Error(`Invalid events in lib/data/events-data.ts:\n- ${problems.join("\n- ")}`);
}

validateEvents(events);

const upcomingEvents = () => events.filter((event) => isUpcoming(event));
export const firstEvent = events.reduce((oldest, event) => (event.startDate < oldest.startDate ? event : oldest));
export const pastEvents = () => events.filter((event) => !isUpcoming(event));
export const nextEvent = () => [...upcomingEvents()].sort((a, b) => a.startDate.localeCompare(b.startDate))[0];

export function eventSeries(event: EventType) {
  const series = event.name.replace(/'\d{2}$| \d{4}$/, "");
  return series.includes("Code4Hope Hackathon") ? "Code4Hope Hackathon" : series;
}

export function eventHref(event: EventType) {
  return `/events?event=${event.id}`;
}

// Old links to the event before it moved to summer 2027 still resolve.
export function resolveEventId(rawId: string | null) {
  return rawId === "impactx-26" ? "impactx-27" : rawId;
}
