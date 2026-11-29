import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ORG } from "@/lib/seo"
import { cn } from "@/lib/utils"

type Chapter = {
  region: string
  lead: string
  role: string
}

// Only chapter names and their leads are shown. Don't add personal emails,
// schools, ages or home towns.
const chapters: Chapter[] = [
  { region: "New Jersey", lead: "Aryan Mittal", role: "Founder and chapter lead" },
  { region: "India", lead: "Malay Patel", role: "Chapter lead" },
  { region: "Singapore", lead: "Gong Ming", role: "Chapter lead" },
]

const whatChaptersDo = [
  {
    title: "Run events where you live",
    body: "Host hackathons, workshops and coding sessions for high school students in your city, state or country.",
  },
  {
    title: "Build for a cause",
    body: "Every chapter event points student projects at real problems, the same way our main hackathons do.",
  },
  {
    title: "Work with the core team",
    body: "Chapter leads work alongside the executive board on planning, judges, sponsors and getting the word out.",
  },
]

const steps = [
  {
    title: "Email us",
    body: "Tell us who you are, where you'd run the chapter, and whether it would be local or national.",
  },
  {
    title: "Talk it through",
    body: "We'll set up a call to go over what you have in mind and what help you'd need from us.",
  },
  {
    title: "Plan your first event",
    body: "Once you're set up as a chapter lead, start with one event and build from there.",
  },
]

const applyHref = `mailto:${ORG.email}?subject=${encodeURIComponent("Starting a Code4Hope chapter")}`

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"

export default function ChaptersPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24">
        <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
          Start a chapter
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
          Code4Hope chapters bring our hackathons and workshops to students in more places. You can start one for your
          town, your state or your whole country.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild size="lg" className={cn("transition-[background-color,transform] active:scale-[0.96]", focusRing)}>
            <a href={applyHref}>
              Start a chapter
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </header>

      {/* Current chapters */}
      <section aria-labelledby="chapters-heading" className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-6 md:mb-8">
            <h2 id="chapters-heading" className="text-3xl font-semibold tracking-tight text-ink">
              Our chapters
            </h2>
            <p className="mt-2 max-w-2xl text-pretty text-slate">
              Code4Hope runs in {chapters.length} places today.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 md:gap-6">
            {chapters.map((chapter) => (
              <li key={chapter.region} className="reveal rounded-2xl border border-hairline bg-canvas p-6">
                <MapPin aria-hidden="true" className="mb-6 size-5 text-brand-blue-deep" />
                <h3 className="text-xl font-semibold tracking-tight text-ink">{chapter.region}</h3>
                <p className="mt-1 text-slate">
                  Led by <span className="text-ink">{chapter.lead}</span>, {chapter.role.toLowerCase()}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What chapters do */}
      <section aria-labelledby="what-heading" className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 id="what-heading" className="reveal mb-6 text-3xl font-semibold tracking-tight text-ink md:mb-8">
            What a chapter does
          </h2>
          <ul className="grid gap-x-8 gap-y-6 border-t border-hairline pt-6 sm:grid-cols-3">
            {whatChaptersDo.map((item) => (
              <li key={item.title} className="reveal">
                <h3 className="mb-2 font-semibold text-ink">{item.title}</h3>
                <p className="text-pretty text-slate">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to start one */}
      <section aria-labelledby="how-heading" className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 id="how-heading" className="reveal mb-6 text-3xl font-semibold tracking-tight text-ink md:mb-8">
            How to start one
          </h2>
          <ol className="divide-y divide-hairline border-y border-hairline">
            {steps.map((step, index) => (
              <li key={step.title} className="reveal flex gap-6 py-6">
                <span className="w-6 shrink-0 font-semibold tabular-nums text-slate">{index + 1}</span>
                <div>
                  <h3 className="mb-1 font-semibold text-ink">{step.title}</h3>
                  <p className="text-pretty text-slate">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Apply */}
      <section className="pb-20 pt-4 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="reveal mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Bring Code4Hope to your area</h2>
              <p className="text-pretty text-slate">
                Any high school student can apply to lead a chapter. Email{" "}
                <a href={applyHref} className="text-ink underline underline-offset-4">
                  {ORG.email}
                </a>{" "}
                and tell us where you are.
              </p>
            </div>
            <Button asChild size="lg" className={cn("transition-[background-color,transform] active:scale-[0.96]", focusRing)}>
              <a href={applyHref}>
                Email us
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
