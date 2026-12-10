import { RuleTester } from "eslint"
import tseslint from "typescript-eslint"
import { describe, it } from "vitest"

import plugin from "../quality/eslint-plugin.mjs"

RuleTester.describe = describe
RuleTester.it = it

const tester = new RuleTester({
  languageOptions: { parser: tseslint.parser, parserOptions: { ecmaFeatures: { jsx: true } } },
})

const at = (path: string) => `${process.cwd()}/${path}`
const page = at("app/example/page.tsx")
const rules = plugin.rules

tester.run("no-season-range", rules["no-season-range"], {
  valid: [
    { code: `const a = "2025-06-27"`, filename: page },
    { code: `const a = <p>Founded in 2024</p>`, filename: page },
  ],
  invalid: [
    { code: `const a = <p>Our 2024-2025 sponsors</p>`, filename: page, errors: [{ messageId: "season" }] },
    { code: "const a = `Team 2025–26`", filename: page, errors: [{ messageId: "season" }] },
  ],
})

tester.run("no-eyebrow", rules["no-eyebrow"], {
  valid: [
    { code: `const a = <div><h2>Events</h2><p>Every hackathon we have run, newest first, with dates.</p></div>`, filename: page },
    { code: `const a = <div><Image src="x" alt="" /><h1>Title</h1></div>`, filename: page },
  ],
  invalid: [
    { code: `const a = <div><p className="uppercase">Our story</p><h1>About</h1></div>`, filename: page, errors: [{ messageId: "eyebrow" }] },
    { code: `const a = <header><span>Upcoming</span>\n<h2>ImpactX</h2></header>`, filename: page, errors: [{ messageId: "eyebrow" }] },
  ],
})

tester.run("no-hardcoded-event-facts", rules["no-hardcoded-event-facts"], {
  valid: [
    { code: `const a = <p>{formatEventDate(e.startDate, e.endDate)}</p>`, filename: page },
    { code: `const date = "July 23, 2027"`, filename: page },
    { code: `const a = <p>July 23, 2027</p>`, filename: at("lib/data/events-data.tsx") },
  ],
  invalid: [
    { code: `const a = <p>Join us on July 23, 2027</p>`, filename: page, errors: [{ messageId: "date" }] },
    { code: `const a = <img alt="Photos from December 2024" />`, filename: page, errors: [{ messageId: "date" }] },
    { code: `const a = <p>We have run five hackathons</p>`, filename: page, errors: [{ messageId: "count" }] },
  ],
})

tester.run("no-nested-main", rules["no-nested-main"], {
  valid: [{ code: `const a = <main>{children}</main>`, filename: at("app/layout.tsx") }],
  invalid: [{ code: `const a = <main>Page</main>`, filename: page, errors: [{ messageId: "main" }] }],
})

tester.run("json-ld-component", rules["json-ld-component"], {
  valid: [
    { code: `const a = <JsonLd data={x} />`, filename: page },
    { code: `const a = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: x }} />`, filename: at("components/json-ld.tsx") },
  ],
  invalid: [
    {
      code: `const a = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />`,
      filename: page,
      errors: [{ messageId: "jsonLd" }, { messageId: "innerHtml" }],
    },
  ],
})

tester.run("external-link", rules["external-link"], {
  valid: [
    { code: `const a = <ExternalLink href="https://x.org">X</ExternalLink>`, filename: page },
    { code: `const a = <a {...props} target="_blank" />`, filename: at("components/external-link.tsx") },
  ],
  invalid: [{ code: `const a = <a href="https://x.org" target="_blank">X</a>`, filename: page, errors: [{ messageId: "blank" }] }],
})

tester.run("color-tokens", rules["color-tokens"], {
  valid: [
    { code: `const a = <p className="text-slate hover:text-ink bg-surface text-sm/6 w-1/2 z-overlay" />`, filename: page },
    { code: `const colors = { ink: "#09090b" }`, filename: at("lib/tokens.ts") },
    { code: `const a = <a href="https://example.org/#faq">x</a>`, filename: page },
  ],
  invalid: [
    { code: `const a = <p className="text-white/80" />`, filename: page, errors: [{ messageId: "palette" }] },
    { code: `const a = <p className="hover:bg-ink/50" />`, filename: page, errors: [{ messageId: "alpha" }] },
    { code: `const a = <p className="bg-blue-500" />`, filename: page, errors: [{ messageId: "palette" }] },
    { code: `const a = <p className="group-hover:bg-[#ff0000]" />`, filename: page, errors: [{ messageId: "raw" }] },
    { code: `const a = <p className="bg-[color:var(--brand)]" />`, filename: page, errors: [{ messageId: "arbitraryColor" }] },
    { code: `const theme = { color: "rgba(0, 0, 0, 0.5)" }`, filename: page, errors: [{ messageId: "raw" }] },
    { code: `const a = <div className="fixed z-[60]" />`, filename: page, errors: [{ messageId: "zIndex" }] },
  ],
})

tester.run("focus-ring", rules["focus-ring"], {
  valid: [
    { code: `const a = <button className="focus-ring focus-visible:ring-offset-0 focus-visible:ring-inverse" />`, filename: page },
  ],
  invalid: [
    { code: `const a = <button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" />`, filename: page, errors: [{ messageId: "handRolled" }] },
    { code: `const a = <input className="focus:outline-none" />`, filename: page, errors: [{ messageId: "handRolled" }] },
  ],
})
