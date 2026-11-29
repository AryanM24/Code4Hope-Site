// Photos on /gallery.

export type GalleryImage = {
  id: number
  src: string
  alt: string
  category: "hackathon" | "workshop" | "community"
  description: string
  date: string
}

const rawGalleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/c4h@hackjps25/c4h@hackjps1.jpeg",
    alt: "Code4Hope workshop at HackJPS",
    category: "workshop",
    description:
      "At HackJPS, the annual hackathon run by JPS Robotics Team 2554, we gave a 30-minute talk on turning a hackathon project into a real startup. We walked through validating an idea, building an MVP, and pitching to investors, along with practical ways to find target users, collect feedback, and use free tools to grow an early product. We used examples of ventures started by high schoolers, pointed out the mistakes that tend to sink them, and encouraged everyone to keep working on their projects after the weekend.",
    date: "June 15, 2025",
  },
  {
    id: 2,
    src: "/c4h@c4h.JPG",
    alt: "Entrepreneurship workshop at Code4Hope '25",
    category: "workshop",
    description:
      "At Code4Hope '25, our 2025 STEM hackathon, we ran a workshop on the basics of starting a company, for students who wanted to think past the code. For the hands-on part, we gave everyone a silly but relatable problem, melting ice cream, and one minute to pitch a startup that solves it. One team used real science and proposed endothermic phase change materials to keep the ice cream cold. Another leaned into the problem and pitched melted ice cream as a nostalgic dessert drink. There was a lot of laughing, and a good conversation about how even a ridiculous problem can lead to a real business idea.",
    date: "July 10, 2025",
  },
  {
    id: 3,
    src: "/angel@c4h.JPG",
    alt: "Angel Rodriguez at Code4Hope '25",
    category: "workshop",
    description:
      "College professor and Microsoft Technology Strategist Abel Angel Rodriguez ran a workshop on DevOps and cloud computing, covering the tools and practices behind modern software development. He ran it as a discussion instead of a lecture, with questions and back-and-forth throughout, and participants really enjoyed that format. Students left with a practical picture of how professional developers ship code and keep it reliable in real projects.",
    date: "July 10, 2025",
  },
  {
    id: 4,
    src: "/c4h2025round2.JPG",
    alt: "Round 2 finalists at Code4Hope '25",
    category: "hackathon",
    description:
      "About 40 finalists joined us, in person and online, for the second round of Code4Hope '25, our 2025 STEM hackathon. Each team gave a 10-minute pitch to the judges on their solution to a real-world problem in health, sustainability, education, or finance, walking through their prototype, research, and impact. You could see weeks of work in the presentations.",
    date: "July 10, 2025",
  },
  {
    id: 5,
    src: "/ProjectCARE@c4h25.JPG",
    alt: "Card-making with Project CARE at Code4Hope '25",
    category: "community",
    description:
      "Project CARE ran a workshop at Code4Hope '25 that started with their mission: supporting children with cancer through acts of kindness and community engagement. After sharing their story, they had participants make handmade cards, with encouraging messages and colorful designs, for kids going through treatment.",
    date: "July 10, 2025",
  },
  {
    id: 6,
    src: "/limitdigital@c4h25.JPG",
    alt: "Healthy digital habits with Limit Digital",
    category: "community",
    description:
      "Limit Digital led a workshop at Code4Hope '25 on healthy digital habits. They talked about their mission of helping students build a balanced relationship with technology, with a focus on mindfulness, screen time awareness, and mental wellness. The discussion had everyone look honestly at their own tech use, and participants left with practical ways to make it healthier.",
    date: "July 10, 2025",
  },
  {
    id: 7,
    src: "/c4hxdivergent-team.JPG",
    alt: "Code4Hope x Divergent Teams 2025",
    category: "hackathon",
    description:
      "Coming back to New York for Code4Hope and Divergent Teams 2025 felt like a homecoming for our team. 125 students spent the day at Microsoft's Times Square office in a one-day sprint hackathon, building products and pitches fast before presenting to a panel of Microsoft judges. With only hours to work, teams had to settle on an idea, get feedback from mentors, and show how their technology could address a challenge in their community.",
    date: "November 11, 2025",
  },
  {
    id: 8,
    src: "/c4hxdivergent-speech.JPG",
    alt: "Code4Hope's opening speech at C4H x Divergent 2025",
    category: "community",
    description:
      "Before judging started, Code4Hope opened the day. Founder Aryan Mittal and the Code4Hope executive board gave a speech to get everyone ready for a day of building.",
    date: "November 11, 2025",
  },
  {
    id: 9,
    src: "/c4hxdivergent-workshop.JPG",
    alt: "\"Hack to Business\" workshop at C4H x Divergent 2025",
    category: "workshop",
    description:
      "Our \"Hack to Business\" workshop debuted at C4H'25 and came back for Divergent Teams, adapted for a new crowd. Participants, judges, and volunteers pulled their chairs into a tight circle while we talked through validating users, prototyping quickly, and pitching like founders. The live exercise was the same as before, take a playful problem and come up with a market-ready fix in minutes, but the conversation went somewhere new. Students and volunteers raced to come up with ideas, then presented them to our board, who gave feedback and advice on each product.",
    date: "November 11, 2025",
  },
  {
    id: 10,
    src: "/c4hworkshophackjps.jpeg",
    alt: "Code4Hope talk at HackJPS",
    category: "workshop",
    description:
      "Another photo from our 30-minute talk at HackJPS, JPS Robotics Team 2554's annual hackathon, on taking a hackathon project past the weekend: validating the idea, building an MVP, and pitching it to investors.",
    date: "June 15, 2025",
  },
]

// Newest first
export const galleryImages = [...rawGalleryImages].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
)
