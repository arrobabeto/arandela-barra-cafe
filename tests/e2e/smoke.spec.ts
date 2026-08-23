import { expect, test } from "@playwright/test"
import fs from "node:fs"

const manifest = JSON.parse(fs.readFileSync("content-manifest.json", "utf8"))
const minMainSections = manifest.e2e?.minMainSections ?? 1

test.describe("smoke", () => {
  test("home responds 200 with sections in main", async ({ page }) => {
    const response = await page.goto("/")
    expect(response?.status()).toBe(200)
    const sectionCount = await page.locator("main section").count()
    expect(sectionCount).toBeGreaterThanOrEqual(minMainSections)
  })

  test("home renders hero section", async ({ page }) => {
    const response = await page.goto("/")
    expect(response?.status()).toBe(200)
    await expect(page.getByTestId("section-hero")).toBeVisible()
    await expect(
      page.getByText(/El café es pausa, es memoria, es oficio y origen\./i),
    ).toBeVisible()
  })

  test("home renders every landing section from the CMS", async ({ page }) => {
    await page.goto("/")
    for (const id of [
      "section-hero",
      "section-trust",
      "section-philosophy",
      "section-coffees",
      "section-bakery",
      "section-team",
      "section-awards",
      "section-courses",
      "section-reviews",
      "section-locations",
    ]) {
      await expect(page.locator(`[data-testid="${id}"]`)).toHaveCount(1)
    }
    await expect(page.locator("footer")).toHaveCount(1)
  })

  test("unknown slug returns HTTP 404 in mock mode", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-page-xyz")
    expect(response?.status()).toBe(404)
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /no encontrada|not found/i,
    )
  })

  test("home does not show the debug panel", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Missing section component")).toHaveCount(0)
  })

  test("SEO tags are present on home", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /./,
    )
    await expect(page).toHaveTitle(/Café de Especialidad en San Luis Potosí/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /especialidad.*San Luis Potosí/i,
    )
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /Arandela/,
    )
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      /./,
    )
    expect(
      await page.locator('script[type="application/ld+json"]').count(),
    ).toBeGreaterThan(0)

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents()
    const joined = jsonLd.join("\n")
    expect(joined).toContain("CafeOrCoffeeShop")
    expect(joined).toContain("BreadcrumbList")
    expect(joined).not.toContain("aggregateRating")
  })

  test("home H1 carries the focus keyphrase", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      /Café de especialidad.*San Luis Potosí/i,
    )
  })

  test("JSON-LD escapes script-breaking sequences", async ({ page }) => {
    await page.goto("/")
    const scripts = page.locator('script[type="application/ld+json"]')
    const count = await scripts.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i++) {
      const raw = await scripts.nth(i).innerHTML()
      expect(raw).not.toMatch(/<\/script/i)
      // Hostile closers must be unicode-escaped if present in data
      expect(raw.includes("<")).toBe(false)
    }
  })

  test("sitemap and robots respond", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml")
    expect(sitemap.status()).toBe(200)
    expect(sitemap.headers()["content-type"]).toMatch(/xml/)

    const robots = await request.get("/robots.txt")
    expect(robots.status()).toBe(200)
    const text = await robots.text()
    expect(text).toMatch(/sitemap/i)
    expect(text).toMatch(/GPTBot/)
    expect(text).toMatch(/llms\.txt/i)

    const llms = await request.get("/llms.txt")
    expect(llms.status()).toBe(200)
    const llmsText = await llms.text()
    expect(llmsText).toMatch(/CafeOrCoffeeShop|especialidad/i)
  })

  test("HTML does not leak secret key material", async ({ page }) => {
    await page.goto("/")
    const html = await page.content()
    expect(html).not.toMatch(/X-API-KEY["']?\s*[:=]\s*["'][A-Za-z0-9+/=]{20,}/)
    expect(html).not.toMatch(/figd_[A-Za-z0-9]{10,}/)
  })
})
