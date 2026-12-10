const MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)"
const NUMBER = "(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"
const eventDatePattern = new RegExp(`\\b${MONTH}\\.? (?:\\d{1,2}\\b|\\d{4}\\b)`)
const eventCountPattern = new RegExp(`\\b${NUMBER} (?:hackathons|events)\\b`, "i")
const seasonPattern = /\b20(\d{2})\s*[-–—/]\s*(?:20)?(\d{2})\b(?!-)/g

const relative = (context) => context.filename.slice(context.cwd.length + 1)

const elementName = (node) => (node.openingElement.name.type === "JSXIdentifier" ? node.openingElement.name.name : null)

const attribute = (node, name) =>
  node.openingElement.attributes.find((attr) => attr.type === "JSXAttribute" && attr.name.name === name)

const staticValue = (attr) => {
  if (!attr?.value) return null
  if (attr.value.type === "Literal") return String(attr.value.value)
  if (attr.value.type === "JSXExpressionContainer" && attr.value.expression.type === "Literal") {
    return String(attr.value.expression.value)
  }
  return null
}

function eachText(context, check) {
  const visit = (node, text) => {
    const problem = check(text)
    if (problem) context.report({ node, ...problem })
  }
  return {
    JSXText: (node) => visit(node, node.value),
    Literal: (node) => {
      if (typeof node.value === "string") visit(node, node.value)
    },
    TemplateElement: (node) => visit(node, node.value.cooked ?? node.value.raw),
  }
}

/** @type {import("eslint").Rule.RuleModule} */
const noSeasonRange = {
  meta: {
    type: "problem",
    messages: {
      season:
        'Do not label the org, team or sponsors with a season like "{{text}}". Drop the range, or name the specific event and its date from lib/data/events-data.ts.',
    },
    schema: [],
  },
  create: (context) =>
    eachText(context, (text) => {
      for (const match of text.matchAll(seasonPattern)) {
        if ((Number(match[1]) + 1) % 100 === Number(match[2])) return { messageId: "season", data: { text: match[0] } }
      }
      return null
    }),
}

const isBlankText = (child) => child.type === "JSXText" && child.value.trim() === ""

/** @type {import("eslint").Rule.RuleModule} */
const noEyebrow = {
  meta: {
    type: "problem",
    messages: {
      eyebrow:
        "Do not put a short label above an <{{heading}}> (an eyebrow). Delete the label, or fold its words into the heading or the paragraph under it.",
    },
    schema: [],
  },
  create: (context) => ({
    JSXElement(node) {
      const heading = elementName(node)
      if (heading !== "h1" && heading !== "h2") return
      const siblings = node.parent.type === "JSXElement" || node.parent.type === "JSXFragment" ? node.parent.children : []
      const before = siblings.slice(0, siblings.indexOf(node)).filter((child) => !isBlankText(child))
      const previous = before[before.length - 1]
      if (previous?.type !== "JSXElement" || !["p", "span", "div"].includes(elementName(previous))) return
      const words = previous.children
        .filter((child) => child.type === "JSXText")
        .map((child) => child.value)
        .join(" ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
      const textOnly = previous.children.every((child) => child.type === "JSXText" || child.type === "JSXExpressionContainer")
      if (textOnly && words.length > 0 && words.length <= 5) {
        context.report({ node: previous, messageId: "eyebrow", data: { heading } })
      }
    },
  }),
}

/** @type {import("eslint").Rule.RuleModule} */
const noHardcodedEventFacts = {
  meta: {
    type: "problem",
    messages: {
      date: 'Do not hardcode the event date "{{text}}". Read it from lib/data/events-data.ts with formatEventDate, formatEventDates or formatMonthYear from lib/events.ts.',
      count:
        'Do not hardcode the event count "{{text}}". Derive it from lib/data/events-data.ts with the lib/events.ts helpers, for example numberWord(pastEvents().length).',
    },
    schema: [],
  },
  create: (context) => {
    if (relative(context).startsWith("lib/data/") || /\.test\.tsx?$/.test(context.filename)) return {}
    const inJsx = (node) => {
      for (let current = node.parent; current; current = current.parent) {
        if (current.type === "JSXElement" || current.type === "JSXAttribute") return true
      }
      return false
    }
    const check = (node, text) => {
      if (!inJsx(node)) return
      const date = text.match(eventDatePattern)
      if (date) return context.report({ node, messageId: "date", data: { text: date[0] } })
      const count = text.match(eventCountPattern)
      if (count) context.report({ node, messageId: "count", data: { text: count[0] } })
    }
    return {
      JSXText: (node) => check(node, node.value),
      Literal: (node) => {
        if (typeof node.value === "string") check(node, node.value)
      },
      TemplateElement: (node) => check(node, node.value.cooked ?? node.value.raw),
    }
  },
}

/** @type {import("eslint").Rule.RuleModule} */
const noNestedMain = {
  meta: {
    type: "problem",
    messages: {
      main: "The root layout (app/layout.tsx) already renders the page's only <main>. Use a <div> or <section> here.",
    },
    schema: [],
  },
  create: (context) =>
    relative(context) === "app/layout.tsx"
      ? {}
      : {
          JSXElement(node) {
            if (elementName(node) === "main") context.report({ node, messageId: "main" })
          },
        },
}

/** @type {import("eslint").Rule.RuleModule} */
const jsonLdComponent = {
  meta: {
    type: "problem",
    messages: {
      jsonLd:
        'Render structured data with <JsonLd data={...} /> from @/components/json-ld, which escapes "<" so the JSON cannot close the script tag.',
      innerHtml:
        "dangerouslySetInnerHTML is only allowed inside components/json-ld.tsx. Render the content as JSX, or structured data with <JsonLd />.",
    },
    schema: [],
  },
  create: (context) =>
    relative(context) === "components/json-ld.tsx"
      ? {}
      : {
          JSXElement(node) {
            if (elementName(node) === "script" && staticValue(attribute(node, "type")) === "application/ld+json") {
              context.report({ node, messageId: "jsonLd" })
            }
          },
          JSXAttribute(node) {
            if (node.name.name === "dangerouslySetInnerHTML") context.report({ node, messageId: "innerHtml" })
          },
        },
}

/** @type {import("eslint").Rule.RuleModule} */
const externalLink = {
  meta: {
    type: "problem",
    messages: {
      blank:
        'Use <ExternalLink> from @/components/external-link for links that open a new tab. It sets target, rel and the "(opens in a new tab)" text for screen readers.',
    },
    schema: [],
  },
  create: (context) =>
    relative(context) === "components/external-link.tsx"
      ? {}
      : {
          JSXAttribute(node) {
            if (node.name.name === "target" && staticValue(node) === "_blank") context.report({ node, messageId: "blank" })
          },
        },
}

const rawColorPattern = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color-mix)\(/i
const colorUtility =
  /^(?:text|bg|border(?:-[xytrbl])?|ring|ring-offset|from|via|to|fill|stroke|outline|divide|decoration|placeholder|caret|accent|shadow)-(.+)$/
const fontSize = /^(?:xs|sm|base|lg|[2-9]?xl)$/
const tailwindPalette =
  /^(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})$/

const classProblems = (text) =>
  text.split(/\s+/).flatMap((token) => {
    const utility = token.replace(/^(?:[\w-]*(?:\[[^\]]*\])?[\w-]*:)+/, "").replace(/^[!-]/, "")
    if (/^z-(?:\d+|\[.+\])$/.test(utility)) return [{ messageId: "zIndex", data: { token } }]
    const match = utility.match(colorUtility)
    if (!match) return []
    const [value, alpha] = match[1].split("/")
    if (value.startsWith("[") && /#|rgb|hsl|color|oklch/.test(value)) return [{ messageId: "arbitraryColor", data: { token } }]
    if (tailwindPalette.test(value)) return [{ messageId: "palette", data: { token } }]
    if (alpha !== undefined && !fontSize.test(value)) return [{ messageId: "alpha", data: { token } }]
    return []
  })

/** @type {import("eslint").Rule.RuleModule} */
const colorTokens = {
  meta: {
    type: "problem",
    messages: {
      raw: "Raw colour \"{{text}}\". Colours live only in lib/tokens.ts: use a role from there (bg-surface, text-slate, ...), or add a role to lib/tokens.ts if none fits.",
      palette:
        "\"{{token}}\" is not a colour token, so Tailwind generates nothing for it. Use a role from lib/tokens.ts: text-inverse on dark or image backgrounds, bg-ink, bg-scrim for overlays.",
      alpha:
        "\"{{token}}\" fakes a shade with opacity. Use a solid role from lib/tokens.ts (for example text-inverse-muted, bg-surface), or a scrim role for overlays.",
      arbitraryColor: "\"{{token}}\" hardcodes a colour. Add a role to lib/tokens.ts and use its class.",
      zIndex: "\"{{token}}\" hardcodes a z-index. Use a layer from lib/tokens.ts (z-header, z-overlay, z-menu-backdrop, z-menu), or add one there.",
    },
    schema: [],
  },
  create: (context) =>
    relative(context) === "lib/tokens.ts"
      ? {}
      : eachText(context, (text) => {
          const raw = text.match(rawColorPattern)
          if (raw) return { messageId: "raw", data: { text: raw[0] } }
          return classProblems(text)[0] ?? null
        }),
}

const focusPart = /^(?:focus|focus-visible):(?:outline-none|ring-\d|ring)$/

/** @type {import("eslint").Rule.RuleModule} */
const focusRing = {
  meta: {
    type: "problem",
    messages: {
      handRolled:
        "\"{{token}}\" hand-rolls a focus style. Use the focus-ring class from app/globals.css; change only its offset (focus-visible:ring-offset-0/4) or colour (focus-visible:ring-inverse on dark backgrounds).",
    },
    schema: [],
  },
  create: (context) =>
    eachText(context, (text) => {
      const token = text.split(/\s+/).find((part) => focusPart.test(part))
      return token ? { messageId: "handRolled", data: { token } } : null
    }),
}

const plugin = {
  meta: { name: "code4hope" },
  rules: {
    "no-season-range": noSeasonRange,
    "no-eyebrow": noEyebrow,
    "no-hardcoded-event-facts": noHardcodedEventFacts,
    "no-nested-main": noNestedMain,
    "json-ld-component": jsonLdComponent,
    "external-link": externalLink,
    "color-tokens": colorTokens,
    "focus-ring": focusRing,
  },
}

export default plugin
