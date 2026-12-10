import c4h2025 from "@/public/c4h2025.png";
import type { StaticImageData } from "next/image";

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
