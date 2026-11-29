import c4h2025 from "@/public/c4h2025.png";
import type { StaticImageData } from "next/image";

/** A past winning project. Not rendered right now; kept as the record of results. */
export interface Winner {
  id: number;
  name: string;
  projectName: string;
  event: string;
  year: string;
  awardName: string;
  description: string;
  image: string;
  devpostLink?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface EventData {
  image: string | StaticImageData;
  title: string;
  /** Human-readable date shown on the card. */
  date: string;
  /** ISO start date (YYYY-MM-DD). Drives which events the homepage shows. */
  startDate: string;
  location: string;
  description: string;
  link: string;
  isOver: boolean;
}

export const previousWinnersData: Winner[] = [
  {
    id: 1,
    name: "Ryder H., Randy T.",
    projectName: "LingoBuddy",
    event: "Code4Hope '25",
    year: "2025",
    awardName: "1st Place Winner",
    description: "A language learning app that pairs learners with native speakers for one-on-one conversation practice.",
    image: "https://d112y698adiu2z.cloudfront.net/photos/production/solution_photos/003/546/964/datas/xlarge.png",
    devpostLink: "https://devpost.com/software/lingobuddy-zy8v06",
  },
  {
    id: 2,
    name: "Neil M., Georgiy D., Lakshya D., Advik V.",
    projectName: "ClimaGrid",
    event: "Code4Hope '25",
    year: "2025",
    awardName: "2nd Place Winner",
    description: "A climate monitoring and forecasting tool meant to help local communities plan for extreme weather and other climate effects.",
    image: "https://d112y698adiu2z.cloudfront.net/photos/production/solution_photos/003/552/901/datas/xlarge.png",
    devpostLink: "https://www.youtube.com/embed/3jUIG-Xd95I",
  },
  {
    id: 3,
    name: "Hritvik S., Vedo B., Varenya G., Rijul R.",
    projectName: "TheraBot",
    event: "Code4Hope '25",
    year: "2025",
    awardName: "3rd Place Winner",
    description: "A chat-based mental health companion that points people to support resources and helps them keep a personal care plan.",
    image: "https://d112y698adiu2z.cloudfront.net/photos/production/solution_photos/003/556/730/datas/xlarge.png",
    devpostLink: "https://www.youtube.com/embed/FPXkf4AanCg",
  },
  {
    id: 4,
    name: "Vasil V., Crep V., Aleksandar H., Dimitar A.",
    projectName: "Quare AI",
    event: "ImpactX '24",
    year: "2024",
    awardName: "1st Place Overall",
    description: "An AI tool that helps people make sense of their symptoms and decide when it is time to see a professional.",
    image: "/QuareAI.png",
    devpostLink: "https://devpost.com/software/quare-ai?_gl=1*1v3yyp9*_gcl_au*MTY0NTM5MTU2My4xNzQ0OTA2NjI0*_ga*MjA4MDkzMTE1NC4xNzMwNzk4NDkz*_ga_0YHJK3Y10M*czE3NDc5NTMzMzckbzE3OCRnMSR0MTc0Nzk1MzYxNCRqMCRsMCRoMA..",
  },
  {
    id: 5,
    name: "Malay P.",
    projectName: "CourseVerse",
    event: "ImpactX '24",
    year: "2024",
    awardName: "2nd Place Overall",
    description: "A Flutter app that builds a shareable course from just a title and a short description.",
    image: "/CourseVerse.png",
    devpostLink: "https://devpost.com/software/codeverse-d0z5sb?_gl=1*apqm0r*_gcl_au*MTY0NTM5MTU2My4xNzQ0OTA2NjI0*_ga*MjA4MDkzMTE1NC4xNzMwNzk4NDkz*_ga_0YHJK3Y10M*czE3NDc5NTMzMzckbzE3OCRnMSR0MTc0Nzk1NDEyNyRqMCRsMCRoMA..",
  },
  {
    id: 6,
    name: "Chanmin K., Chris S., Aspen K.",
    projectName: "Paywell",
    event: "ImpactX '24",
    year: "2024",
    awardName: "3rd Place Overall",
    description: "Tools that help people work down or clear their medical debt, tailored to their own finances.",
    image: "/PayWell.png",
    devpostLink: "https://devpost.com/software/paywell",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "/c4h@hackjps25/c4h@hackjps1.jpeg",
    alt: "Code4Hope workshop at HackJPS",
    caption: "A 30-minute talk at HackJPS, JPS Robotics Team 2554's annual hackathon, on turning a weekend project into a real startup.",
  },
  {
    src: "/c4hxdivergent-workshop.JPG",
    alt: "\"Hack to Business\" workshop at Divergent Teams x Code4Hope 2025",
    caption: "Our \"Hack to Business\" workshop, first run at Code4Hope '25, came back for the Divergent Teams event.",
  },
  {
    src: "/angel@c4h.JPG",
    alt: "Cloud computing workshop at Code4Hope '25",
    caption: "College professor and Microsoft technology strategist Abel Angel Rodriguez ran a discussion-style workshop on DevOps and cloud computing.",
  },
  {
    src: "/participants1.JPG",
    alt: "Code4Hope '25 finals",
    caption: "About 40 finalists, in person and online, pitched their projects to judges in the second round of Code4Hope '25.",
  },
];

export const upcomingEvents: EventData[] = [
  {
    image: c4h2025,
    title: "Code4Hope '25",
    date: "June 27-29, 2025 and July 10, 2025",
    startDate: "2025-06-27",
    location: "Times Square, New York City, NY",
    description: "A two-round hackathon run like an entrepreneurship competition. Each team was assigned a fictional company and built a fix for one of its problems in sustainability, health, education, or finance. Finalists pitched in person at the Microsoft office in Times Square.",
    link: "/events?event=c4h-2025",
    isOver: true,
  },
  {
    image: "/impactx25-thumbnail.png",
    title: "ImpactX '25",
    date: "Dec 5-7, 2025",
    startDate: "2025-12-05",
    location: "Virtual Event",
    description: "The second ImpactX. A virtual weekend where students built projects aimed at real problems in health, wellness, and education.",
    link: "https://impactx2025.devpost.com/",
    isOver: true,
  },
  {
    image: "/impactx27-cover.png",
    title: "ImpactX '27",
    date: "July 23-25, 2027",
    startDate: "2027-07-23",
    location: "Virtual Event",
    description: "The third ImpactX, and our first in summer. A fully virtual weekend hackathon open to students anywhere, with tracks in sustainability, education, and health and wellness.",
    link: "/events?event=impactx-27",
    isOver: false,
  },
];
