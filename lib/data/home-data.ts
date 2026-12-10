export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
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
