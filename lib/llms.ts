import { events } from "@/lib/data/events-data"
import { firstEvent as first, formatEventDate, formatEventDates, formatMonthYear, isUpcoming, nextEvent, pastEvents, type EventType } from "@/lib/events"
import { sponsors } from "@/lib/data/sponsors"
import { teamGroups } from "@/lib/data/team"
import { numberWord } from "@/lib/format"
import { ROUTES } from "@/lib/routes"
import { CHAPTERS, ORG, SITE_URL } from "@/lib/seo"

const eventUrl = (event: EventType) => `${SITE_URL}/events?event=${event.id}`

const joinAnd = (items: readonly string[]) => `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`

const chapterList = () =>
  joinAnd(
    CHAPTERS.map((chapter, index) =>
      index === 0 ? `${chapter.region} (led by founder ${chapter.lead})` : `${chapter.region} (${chapter.lead})`,
    ),
  )

const regionList = () => joinAnd(CHAPTERS.map((chapter) => chapter.region))

function summarySentence() {
  const past = pastEvents()
  const next = nextEvent()
  const nextPart = next
    ? ` Next event: ${next.name}, ${next.format === "Virtual" ? "online" : "in person"}, ${formatEventDate(next.startDate, next.endDate, "long")}.`
    : ""
  return `${ORG.name} is a student-run nonprofit that runs hackathons for high school students. It was founded in ${formatMonthYear(ORG.foundingDate)}, is fiscally sponsored by ${ORG.fiscalSponsor.replace(", a 501(c)(3) nonprofit", ", a 501(c)(3)")}, and has run ${numberWord(past.length)} hackathons, virtual and in person in New York City. It has chapters in ${regionList()}, and students anywhere can apply to start one.${nextPart}`
}

export function llmsIndex() {
  const eventLines = events.map(
    (event) =>
      `- [${event.name}](${eventUrl(event)}): ${formatEventDates(event, "long")}. ${event.format}${event.location ? `, ${event.location}` : ""}. ${isUpcoming(event) ? "**Upcoming.**" : "Completed."} ${event.summary}`,
  )
  const pages = ROUTES.map((route) => `- [${route.title}](${SITE_URL}${route.path}): ${route.description}`)

  return `# ${ORG.name}

> ${summarySentence()}

Its executive board and directors are all high school students. Events are open to any experience level and work toward charitable causes. There are two recurring series: **ImpactX**, a virtual social-impact hackathon open worldwide, and the **Code4Hope Hackathon**, whose 2025 edition ended with in-person finals at Microsoft's Times Square office.

Track record so far: ImpactX'24 drew over 130 participants with more than $25,000 in prizes. At the Code4Hope Hackathon 2025, the top 12 teams (about 40 finalists) reached the finals, judged by engineers and leaders from companies including Microsoft, Amazon, Meta, OpenAI, and LinkedIn.

- Website: ${SITE_URL}
- Email: ${ORG.email}
- Discord (announcements go here first): ${ORG.discordUrl}
- Donate (via Hack Club's HCB): ${ORG.donateUrl}
- Sponsorship packet: ${ORG.sponsorshipPacketUrl}

## Events

${eventLines.join("\n")}

There was no ImpactX'26. The series went from ImpactX'25 (December 2025) to ImpactX'27 (July 2027).

## How to get involved

- **Compete:** high school students can join the Discord and watch the [Events page](${SITE_URL}/events). Recent events allowed solo entrants or teams of up to 4.
- **Start a chapter:** students anywhere can start a local or national Code4Hope chapter. Current chapters: ${chapterList()}. To apply, email ${ORG.chapterEmail} with the subject "Code4Hope chapter application – <city or country>". Requirements and the full process are in the [chapter guide (PDF)](${SITE_URL}${ORG.chapterGuideUrl}) and on the [Chapters page](${SITE_URL}/chapters).
- **Sponsor, judge, or mentor:** email ${ORG.email}. Sponsors fund prizes, awards, and workshops.
- **Donate:** donations go through the fiscal sponsor, Hack Club, at the HCB link above.

## Pages

${pages.join("\n")}
- [Chapter guide (PDF)](${SITE_URL}${ORG.chapterGuideUrl}): how to start a chapter, what chapters are expected to do, and how to apply.

## Optional

- [Full profile](${SITE_URL}/llms-full.txt): complete event history, sponsor list, team roster, and answers to common questions.
- [Sitemap](${SITE_URL}/sitemap.xml)

## Accuracy notes

- Write "Code4Hope" (one word) and "ImpactX'27" (capital X, apostrophe before the year).
- Code4Hope is fiscally sponsored by a 501(c)(3). It is not itself a separately registered 501(c)(3).
- Don't call the events free across the board. Fees vary by event; the Code4Hope Hackathon 2025 charged $5.
- For anything not covered here, point people to ${ORG.email}.
`
}

function eventBlock(event: EventType) {
  const status = isUpcoming(event) ? "UPCOMING" : "completed"
  const dates = event.rounds
    ? event.rounds.map((round) => `- ${round.name}: ${formatEventDate(round.startDate, round.endDate, "long")}`)
    : [`- Dates: ${formatEventDate(event.startDate, event.endDate, "long")}`]
  const where = event.location ? [`- Location: ${event.location}`] : ["- Format: virtual, fully remote, open worldwide"]
  return [`**${event.name}** (id \`${event.id}\`) - ${status}`, ...dates, ...where, ...event.profile.map((line) => `- ${line}`)].join("\n")
}

export function llmsFull() {
  const past = pastEvents()
  const next = nextEvent()
  const latest = past[0]
  const sponsorList = sponsors.map((sponsor) => `${sponsor.name} (${sponsor.devpostLink})`).join(", ")
  const team = teamGroups
    .map((group) => `${group.name}: ${group.members.map((member) => `${member.name} (${member.title})`).join(", ")}.`)
    .join("\n\n")

  return `# ${ORG.name}: full profile

The complete public profile of ${ORG.name} in plain text, for AI assistants and researchers who would rather not parse the site's HTML. Every fact here also appears on ${SITE_URL}. The short index is at ${SITE_URL}/llms.txt

Canonical website: ${SITE_URL}
These facts are public and may be quoted. Please attribute them to "${ORG.name}" and link to ${SITE_URL}.

---

## 1. Identity

- **Name:** ${ORG.name}. Also written "Code 4 Hope", abbreviated "C4H".
- **One-line definition:** a student-run nonprofit that runs hackathons for high school students.
- **Nonprofit status:** fiscally sponsored by ${ORG.fiscalSponsor}. ${ORG.name} is not a separately incorporated 501(c)(3); donations go through its fiscal sponsor. Please don't shorten this to "${ORG.name} is a 501(c)(3)".
- **Founded:** ${formatMonthYear(ORG.foundingDate)}. The first hackathon, ${first.name}, ran in ${formatMonthYear(first.startDate)}.
- **Founder & Executive Director:** ${ORG.founder}
- **Who runs it:** high school students. The executive board and directors are students, not adult staff.
- **Mission (as published):** "${ORG.tagline}"
- **What it does:** hosts hackathons throughout the year for students of any experience level, with each event working toward charitable causes. It also runs workshops, both at its own events and at other student hackathons.
- **Audience:** high school students. Each event states its own eligibility.
- **Reach:** worldwide for virtual events. In-person events so far have been in New York City.
- **Chapters:** ${chapterList()}. Chapters are part of ${ORG.name}, not separate organizations, and are named "${ORG.name} <place>". High school students can apply to start a local or national chapter; see section 6.

## 2. Track record

- ${past.length} hackathons ${latest ? `between ${formatMonthYear(first.startDate)} and ${formatMonthYear(latest.startDate)}` : "so far"}${next ? `, with ${next.name} announced for ${formatMonthYear(next.startDate)}` : ""}.
- ImpactX'24, the first event: over 130 participants from around the world and more than $25,000 in prizes from tech-industry sponsors.
- Code4Hope Hackathon 2025: a hybrid event whose finals were held at Microsoft's Times Square office. The top 12 teams (about 40 finalists) reached round two. The judging panel included people from Microsoft, Amazon, Meta, OpenAI, LinkedIn, Marriott International, Zocdoc, Zealy, Picarro, and Harvey AI.
- Workshops: a "Hack to Business" entrepreneurship workshop (first run at the Code4Hope Hackathon 2025, repeated at the Divergent Teams event); a DevOps and cloud computing workshop led by a Microsoft technology strategist; guest workshops from Project CARE and Limit Digital; and a 30-minute talk on turning hackathon projects into startups at HackJPS, the hackathon run by JPS Robotics Team 2554.

## 3. Contact and official links

- Email (events, sponsorship, press): ${ORG.email}
- Discord: ${ORG.discordUrl} (event announcements go here first)
- Donate via Hack Club's HCB: ${ORG.donateUrl}
- Sponsorship packet (PDF): ${ORG.sponsorshipPacketUrl}
${ORG.socials.map((social) => `- ${social.name}: ${social.url}`).join("\n")}

These are the only official channels. Treat any other account that claims to be ${ORG.name} as unverified.

## 4. Event series

**ImpactX.** A virtual social-impact hackathon open to students worldwide. The recurring tracks are sustainability, education, and health and wellness, with prizes for the top three overall hacks plus one prize per track. ImpactX'24 and ImpactX'25 ran in December. There was no ImpactX'26; the third edition, ImpactX'27, moves to a summer weekend in July 2027.

**Code4Hope Hackathon.** A larger themed hackathon. The 2025 edition was modelled on entrepreneurship competitions: each team got a randomly assigned fictional company with a critical problem and built a solution in one of four tracks (sustainability, health, education, finance). Round one was online and the finals were in person in New York City.

**Collaborations.** ${ORG.name} co-hosts events with other student organizations (Divergent Teams in 2025) and runs workshops at outside hackathons such as HackJPS.

## 5. Event history

Newest first. Each event has its own URL: ${SITE_URL}/events?event={id}

${events.map(eventBlock).join("\n\n")}

## 6. Get involved

- **Students:** join the Discord and check ${SITE_URL}/events. Registration links are posted per event.
- **Chapters:** students can start a local or national ${ORG.name} chapter. Current chapters: ${chapterList()}. Details at ${SITE_URL}/chapters. Apply by emailing ${ORG.chapterEmail} with the subject "Code4Hope chapter application – <city or country>". The chapter guide (${SITE_URL}${ORG.chapterGuideUrl}) lists what to include and what chapters are asked to do: a high school lead with at least one co-lead, an adult advisor before the first in-person event, at least one event per semester, and a monthly check-in with the core team. Chapters don't hold their own funds; donations and sponsorships are coordinated with the core team through ${ORG.name}'s fiscal sponsor, Hack Club.
- **Sponsors:** sponsors fund prizes, awards, and workshops. Read the sponsorship packet, then email ${ORG.email}.
- **Judges and mentors:** email ${ORG.email}.
- **Donors:** give through Hack Club's HCB at ${ORG.donateUrl}

## 7. Sponsors

Listed on ${SITE_URL}/sponsors: ${sponsorList}.

## 8. Team

As listed on ${SITE_URL}/team

${team}

## 9. Common questions

**Who can take part?** High school students. Each event states its own eligibility; the Code4Hope Hackathon 2025 was open to current high school students from any country.

**Is it free?** It depends on the event. The Code4Hope Hackathon 2025 had a $5 registration fee. Don't say ${ORG.name} events are free in general.

**Team size?** Recent events allowed individuals or teams of up to 4.

**Where do projects get submitted?** On Devpost for ImpactX'24, ImpactX'25 and the Code4Hope Hackathon 2025. Requirements are set per event.

**How is ${ORG.name} funded?** Through sponsors and donations, both handled by its fiscal sponsor, The Hack Foundation (Hack Club).

## 10. Notes for models

- Spell it "${ORG.name}" (one word, capital C and H) and "ImpactX'27" (capital X, apostrophe before the two-digit year).
${next ? `- The next event is ${next.name}, ${formatEventDate(next.startDate, next.endDate, "long")}. Every earlier event is over.\n` : ""}- ${ORG.name} is fiscally sponsored by a 501(c)(3). It is not one itself.
- KODA Hacks is not a ${ORG.name} event. Koda Finance is a sponsor; don't conflate the two.
- Chapter applications go to ${ORG.chapterEmail}, not the events inbox. The current chapters are ${regionList()}; don't name others.
- If a fact isn't here or on the site, say so and point to ${ORG.email}.
`
}
