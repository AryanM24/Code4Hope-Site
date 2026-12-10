import { ArrowRight } from "lucide-react"
import { TeamMemberCard } from "@/components/team-member-card"
import { teamGroups } from "@/lib/data/team"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ExternalLink } from "@/components/external-link"

const totalMembers = teamGroups.reduce((sum, group) => sum + group.members.length, 0)

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

export default function TeamPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Page header */}
      <header
        className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24"
      >
        <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
          Our team
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
          Code4Hope is planned and run by {totalMembers} student volunteers, organized into an executive board, an
          outreach team and chapter leads.
        </p>
      </header>

      {/* Groups */}
      <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-16 md:gap-20">
          {teamGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-24">
              <div className="reveal mb-6 flex flex-col gap-2 md:mb-8">
                <h2 id={`${group.id}-heading`} className="text-3xl font-semibold tracking-tight text-ink">
                  {group.name}
                </h2>
                <p className="max-w-2xl text-pretty text-slate">{group.summary}</p>
              </div>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
                {group.members.map((member) => (
                  <li key={member.name} className="reveal">
                    <TeamMemberCard {...member} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      {/* Join */}
      <section className="pb-20 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div
            className="reveal mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12"
          >
            <div className="max-w-xl">
              <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Join the team</h2>
              <p className="text-pretty text-slate">
                We take applications from students who want to help run our hackathons. The application is on our
                docs site.
              </p>
            </div>
            <Button asChild size="lg" className={cn("transition-[background-color,transform] active:scale-[0.96]", focusRing)}>
              <ExternalLink href="https://docs.code4hope.net/get-started/join">
                Apply to join
                <ArrowRight aria-hidden="true" />
              </ExternalLink>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
