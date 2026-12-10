import { ArrowRight } from "lucide-react"
import { TeamMemberCard } from "@/components/team-member-card"
import { teamGroups } from "@/lib/data/team"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "@/components/external-link"
import { PageHeader } from "@/components/page-header";
import { CtaPanel } from "@/components/cta-panel"

const totalMembers = teamGroups.reduce((sum, group) => sum + group.members.length, 0)

export default function TeamPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Page header */}
      <PageHeader
        title="Our team"
        description={<>Code4Hope is planned and run by {totalMembers} student volunteers, organized into an executive board, an outreach team and chapter leads.</>}
      />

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
          <CtaPanel
            title="Join the team"
            width="max-w-6xl"
            stackUntil="md"
            description={
              <>
                We take applications from students who want to help run our hackathons. The application is on our
                docs site.
              </>
            }
            actions={
              <Button asChild size="lg">
                <ExternalLink href="https://docs.code4hope.net/get-started/join">
                  Apply to join
                  <ArrowRight aria-hidden="true" />
                </ExternalLink>
              </Button>
            }
          />
        </div>
      </section>
    </div>
  )
}
