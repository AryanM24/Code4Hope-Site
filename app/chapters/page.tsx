import { ArrowRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CHAPTERS, ORG, chaptersJsonLd } from "@/lib/seo"

// Chapter names and leads live in lib/seo.ts so the page and the structured
// data never disagree. Don't add personal emails, schools, ages or home towns.
const chapters = CHAPTERS

const whatChaptersDo = [
  {
    title: "Run events where you live",
    body: "Hackathons, workshops and build days for high school students in your city, state or country. You pick the format, the date and the venue.",
  },
  {
    title: "Build for a cause",
    body: "Chapter events work like our main hackathons. Students build projects aimed at real problems, and any proceeds go to charitable causes.",
  },
  {
    title: "Work with the core team",
    body: "We help with judges, sponsor introductions and getting the word out, and you get people who have already run these events.",
  },
]

// Keep in sync with docs/chapter-guide.html, which has the full version.
const asks = [
  {
    title: "A high school student to lead it",
    body: "You apply while you're in high school. Organizing matters more than being the best coder at your school.",
  },
  {
    title: "At least one co-lead",
    body: "Two or three leads who split the work, so the chapter keeps going when one of you gets busy.",
  },
  {
    title: "An adult advisor",
    body: "A teacher, parent or mentor. You can apply without one, but you need one before your first in-person event.",
  },
  {
    title: "One event a semester",
    body: "Your first within about 90 days of starting, then at least one hackathon, workshop or build day each semester.",
  },
  {
    title: "A monthly check-in",
    body: "A short message or call with the core team, plus a recap with attendance and photos after each event.",
  },
  {
    title: "Money through Code4Hope",
    body: "Donations and sponsorships are coordinated with the core team and go through our fiscal sponsor, Hack Club. Chapters don't hold their own funds.",
  },
]

const applySubject = "Code4Hope chapter application – [your city or country]"
const applyHref = `mailto:${ORG.chapterEmail}?subject=${encodeURIComponent(applySubject)}`

const steps = [
  {
    title: "Email Aryan",
    body: (
      <>
        Send your application to{" "}
        <a
          href={applyHref}
          className="rounded-sm text-ink underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"
        >
          {ORG.chapterEmail}
        </a>{" "}
        with the subject &ldquo;Code4Hope chapter application &ndash; your city or country&rdquo;. The guide lists the
        nine things to include, from your co-leads to your first event idea.
      </>
    ),
  },
  {
    title: "Have a call",
    body: "Expect a reply within about two weeks. Then about 30 minutes on video with you and your co-leads.",
  },
  {
    title: "Get onboarded",
    body: "We agree on your chapter name, add you to the team channels and go through the rules on branding, money and safety.",
  },
  {
    title: "Launch",
    body: "We add your chapter to this page and announce it. Then you start planning your first event.",
  },
]

function ApplyButtons() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button asChild size="lg">
        <a href={applyHref}>
          Apply by email
          <ArrowRight aria-hidden="true" />
        </a>
      </Button>
      <Button asChild size="lg" variant="secondary">
        <a href={ORG.chapterGuideUrl} download>
          <Download aria-hidden="true" />
          Download the chapter guide (PDF)
        </a>
      </Button>
    </div>
  )
}

export default function ChaptersPage() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Chapter and how-to structured data, server-rendered into the page HTML. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chaptersJsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="container mx-auto px-4 pb-12 pt-20 text-center md:px-6 md:pb-16 md:pt-24">
        <h1 className="mb-6 text-balance text-5xl font-semibold leading-[1.1] tracking-[-0.05em] text-ink md:text-6xl lg:text-[80px]">
          Start a chapter
        </h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-slate">
          Code4Hope chapters bring our hackathons and workshops to students in more places. You can start one for your
          town, your state or your whole country.
        </p>
        <div className="mt-8 flex justify-center">
          <ApplyButtons />
        </div>
      </header>

      {/* Current chapters */}
      <section aria-labelledby="chapters-heading" className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-6 md:mb-8">
            <h2 id="chapters-heading" className="text-3xl font-semibold tracking-tight text-ink">
              Our chapters
            </h2>
            <p className="mt-2 max-w-2xl text-pretty text-slate">Code4Hope runs in {chapters.length} places today.</p>
          </div>
          <ul className="reveal divide-y divide-hairline border-y border-hairline">
            {chapters.map((chapter) => (
              <li
                key={chapter.id}
                id={chapter.id}
                className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <h3 className="text-xl font-semibold tracking-tight text-ink">{chapter.region}</h3>
                <p className="text-ink">{chapter.lead}</p>
                <p className="text-slate">{chapter.role}</p>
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

      {/* What we ask */}
      <section aria-labelledby="ask-heading" className="container mx-auto px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="reveal mb-6 md:mb-8">
            <h2 id="ask-heading" className="text-3xl font-semibold tracking-tight text-ink">
              What we ask of a chapter
            </h2>
            <p className="mt-2 max-w-2xl text-pretty text-slate">
              The short version. The{" "}
              <a
                href={ORG.chapterGuideUrl}
                className="rounded-sm text-ink underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-deep focus-visible:ring-offset-2"
              >
                chapter guide
              </a>{" "}
              has the details, including your first 90 days and what happens if a chapter goes quiet.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {asks.map((item) => (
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
            How to apply
          </h2>
          <ol className="divide-y divide-hairline border-y border-hairline">
            {steps.map((step, index) => (
              <li key={step.title} className="reveal flex gap-6 py-6">
                <span className="w-6 shrink-0 font-semibold tabular-nums text-slate">{index + 1}</span>
                <div className="max-w-3xl">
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
          <div className="reveal mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-surface p-8 lg:flex-row lg:items-center lg:justify-between md:p-12">
            <div className="max-w-xl">
              <h2 className="mb-3 text-3xl font-semibold tracking-tight text-ink">Bring Code4Hope to your area</h2>
              <p className="text-pretty text-slate">
                Read the guide before you write. It covers what to put in your email, what your first 90 days look
                like, and the rules on branding, money and safety.
              </p>
            </div>
            <ApplyButtons />
          </div>
        </div>
      </section>
    </main>
  )
}
