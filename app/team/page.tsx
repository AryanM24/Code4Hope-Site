"use client"

import { MotionConfig, motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { TeamMemberCard, type TeamMemberCardProps } from "@/components/team-member-card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EASE = [0.22, 1, 0.36, 1] as const

type Member = Pick<TeamMemberCardProps, "name" | "title" | "image" | "linkedin">

type Group = {
  id: string
  name: string
  summary: string
  note?: string
  members: Member[]
}

// Only names, roles, photos and public LinkedIn profiles are shown here. Do not add
// personal emails, phone numbers, schools, ages or personal social accounts.
const groups: Group[] = [
  {
    id: "executive-board",
    name: "Executive board",
    summary: "Sets direction for Code4Hope and leads outreach, marketing, events and community.",
    note: "2024-2025 executive board",
    members: [
      {
        name: "Aryan Mittal",
        title: "Founder & Executive Director",
        image: "https://docs.code4hope.net/img/team-1.jpg",
        linkedin: "https://www.linkedin.com/in/aryan-mittal11/",
      },
      {
        name: "Krish Tated",
        title: "Executive Director of Outreach",
        image: "https://docs.code4hope.net/img/team-2.jpg",
        linkedin: "https://www.linkedin.com/in/krish-tated-388198293/",
      },
      {
        name: "Maira Batra",
        title: "Executive Director of Marketing",
        image: "https://docs.code4hope.net/img/team-3.jpg",
        linkedin: "https://www.linkedin.com/in/maira-batra-054746352/",
      },
      {
        name: "Ranya Chaudhary",
        title: "Executive Event Director",
        image: "/team1.jpeg",
        linkedin: "https://www.linkedin.com/in/ranya-chaudhary-b41169375/",
      },
      {
        name: "Sarvin Bhutani",
        title: "Executive Director of Community",
        image: "/exec_director_community.jpeg",
      },
    ],
  },
  {
    id: "outreach",
    name: "Outreach team",
    summary: "Connects with students, educational institutions and charitable organizations.",
    members: [
      {
        name: "Aryan Varshney",
        title: "Outreach Director",
        image: "https://myainak.org/wp-content/uploads/2024/08/aryan.png",
      },
      {
        name: "Aakansha Sharma",
        title: "Director of Outreach & Legal Operations",
        image: "/team5.JPG",
      },
      {
        name: "Madhav Kuruba",
        title: "Outreach Director",
        image: "/madhav.jpeg",
      },
      {
        name: "Adit Mehta",
        title: "Outreach Director",
        image:
          "https://media.licdn.com/dms/image/v2/D4E03AQGHm4JluculWw/profile-displayphoto-shrink_200_200/B4EZdCv9xgH0AY-/0/1749171559832?e=1759363200&v=beta&t=rHHHj46VejKr_VjRYpawpxT643gCx8D_GKmHulC4DQw",
      },
    ],
  },
  {
    id: "operations",
    name: "Operations team",
    summary: "Builds and runs the technical infrastructure behind our events.",
    members: [
      {
        name: "Malay Patel",
        title: "Operations Director",
        image: "https://avatars.githubusercontent.com/u/56907997?v=4",
        linkedin: "https://www.linkedin.com/in/malay-patel-dev/",
      },
      {
        name: "Gong Ming",
        title: "Operations Director",
        image: "https://avatars.githubusercontent.com/u/137864516?v=4",
      },
    ],
  },
]

const totalMembers = groups.reduce((sum, group) => sum + group.members.length, 0)

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: EASE },
}

export default function TeamPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-screen flex-col">
        {/* Page header */}
        <motion.header
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24"
        >
          <p className="mb-4 text-sm font-medium text-brand-blue-deep">Team</p>
          <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
            Our team
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
            Code4Hope is planned and run by {totalMembers} student volunteers, organized into an executive board, an
            outreach team and an operations team.
          </p>
        </motion.header>

        {/* Structure overview */}
        <nav aria-label="Team groups" className="container mx-auto px-4 md:px-6">
          <motion.ul
            {...reveal}
            className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-3"
          >
            {groups.map((group) => (
              <li key={group.id} className="bg-canvas">
                <a
                  href={`#${group.id}`}
                  className={cn(
                    "group flex h-full flex-col gap-2 p-5 transition-colors duration-150 hover:bg-surface md:p-6",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue-deep",
                  )}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-semibold text-ink">{group.name}</span>
                    <span className="text-sm tabular-nums text-slate">
                      {group.members.length} {group.members.length === 1 ? "person" : "people"}
                    </span>
                  </span>
                  <span className="text-pretty text-sm leading-relaxed text-slate">{group.summary}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        </nav>

        {/* Groups */}
        <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-16 md:gap-20">
            {groups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-24">
                <motion.div {...reveal} className="mb-6 flex flex-col gap-2 md:mb-8">
                  {group.note && <p className="text-sm font-medium text-brand-blue-deep">{group.note}</p>}
                  <h2 id={`${group.id}-heading`} className="text-3xl font-semibold tracking-tight text-ink">
                    {group.name}
                  </h2>
                  <p className="max-w-2xl text-pretty text-slate">{group.summary}</p>
                </motion.div>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
                  {group.members.map((member, index) => (
                    <motion.li
                      key={member.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, ease: EASE, delay: Math.min(index, 4) * 0.04 }}
                    >
                      <TeamMemberCard {...member} />
                    </motion.li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {/* Join */}
        <section className="pb-20 md:pb-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              {...reveal}
              className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12"
            >
              <div className="max-w-xl">
                <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Join the team</h2>
                <p className="text-pretty text-slate">
                  We take applications from students who want to help run our hackathons. The application is on our
                  docs site.
                </p>
              </div>
              <Button asChild size="lg" className={cn("transition-[background-color,transform] active:scale-[0.96]", focusRing)}>
                <a href="https://docs.code4hope.net/get-started/join" target="_blank" rel="noopener noreferrer">
                  Apply to join
                  <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  )
}
