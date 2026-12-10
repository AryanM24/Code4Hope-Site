import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"

import { ROUTES } from "@/lib/routes"

async function expectAccessible(page: Page) {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every(
        (animation) =>
          !(animation.timeline instanceof DocumentTimeline) ||
          animation.effect?.getTiming().iterations === Infinity ||
          animation.playState !== "running",
      ),
  )
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze()
  expect(violations.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)).toEqual([])
}

function trackErrors(page: Page) {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  return errors
}

for (const route of ROUTES) {
  test(`${route.path} renders one main and h1 and passes axe`, async ({ page }) => {
    const errors = trackErrors(page)
    const response = await page.goto(route.path)
    expect(response?.status()).toBe(200)
    await expect(page.locator("main")).toHaveCount(1)
    await expect(page.locator("h1")).toHaveCount(1)
    await expectAccessible(page)
    expect(errors).toEqual([])
  })
}

test("event dialog opens from the URL, passes axe and closes with Escape", async ({ page }) => {
  await page.goto("/events?event=impactx-24")
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("heading", { level: 2 })).toContainText("ImpactX'24")
  await expectAccessible(page)
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(page).not.toHaveURL(/event=/)
})

test("the retired impactx-26 link opens ImpactX'27", async ({ page }) => {
  await page.goto("/events?event=impactx-26")
  await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toContainText("ImpactX'27")
})

test("policy dialog opens from the URL and keeps focus inside", async ({ page }) => {
  await page.goto("/legal?policy=privacy")
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await expectAccessible(page)
  for (let step = 0; step < 15; step++) await page.keyboard.press("Tab")
  await expect(dialog.locator(":focus")).toHaveCount(1)
})

test("past event filters toggle their pressed state", async ({ page }) => {
  await page.goto("/events")
  const filters = page.getByRole("group", { name: "Filter by event series" }).getByRole("button")
  const last = filters.last()
  await last.click()
  await expect(last).toHaveAttribute("aria-pressed", "true")
  await expect(filters.first()).toHaveAttribute("aria-pressed", "false")
})

test("gallery lightbox opens, moves and closes", async ({ page }) => {
  await page.goto("/gallery")
  await page.getByRole("main").getByRole("listitem").getByRole("button").first().click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await expectAccessible(page)
  await page.getByRole("button", { name: "Next photo" }).click()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
})

test("mobile menu opens, closes with Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on small screens")
  await page.goto("/")
  const toggle = page.getByRole("button", { name: "Open menu" })
  await toggle.click()
  const menu = page.locator("#mobile-menu")
  await expect(menu).toBeVisible()
  await expectAccessible(page)
  await page.keyboard.press("Escape")
  await expect(menu).toBeHidden()
  await expect(toggle).toBeFocused()
})
