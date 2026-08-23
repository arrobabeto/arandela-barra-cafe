import type { APIRoute } from "astro"
import { listPageSlugs } from "~/lib/orbitype/pages"
import { listPublishedPostIds } from "~/lib/orbitype/posts"
import { DEFAULT_LOCALE } from "~/config/locales"
import { localePath, translate } from "~/lib/i18n"
import { siteDescription, siteName, siteUrl } from "~/lib/site"

export const prerender = false

export const GET: APIRoute = async () => {
  const base = siteUrl()
  const pages = await listPageSlugs()
  const posts = await listPublishedPostIds()

  const pageLinks = pages
    .map((p) => {
      const path = localePath(DEFAULT_LOCALE, p.slug)
      return `- [${p.slug}](${base}${path === "/" ? "/" : path})`
    })
    .join("\n")

  const postLinks = posts
    .map((p) => {
      const slug = translate(p.title, DEFAULT_LOCALE)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
      return `- [${translate(p.title, DEFAULT_LOCALE)}](${base}/posts/${p.id}/${slug})`
    })
    .join("\n")

  const body = `# ${siteName()}

> ${siteDescription()}

## Entity

- Name: Arandela Barra de Café
- Type: Specialty coffee bar and roastery (CafeOrCoffeeShop)
- City: San Luis Potosí, S.L.P., Mexico
- Focus: Café de especialidad, tueste propio, panadería de casa, cursos de barismo
- Branches (confirmed): Arandela Himalaya · Arandela Casa Maka · third branch TBD

## Citable facts

- Specialty coffee: 80+ points on the Specialty Coffee Association 100-point scale
- Roasts coffee in San Luis Potosí for its own bars
- Founder Julieta Vázquez: Campeona Mexicana de Baristas 2014; Mexico representative at the 2015 World Barista Championship
- Public ratings cited on-site: 4.8 Facebook · 4.3 Google (200+ reviews) — not used as schema aggregateRating

## Pages

${pageLinks || "- (none)"}

## Posts

${postLinks || "- (none)"}

## Optional

- [Full content](${base}/llms-full.txt)
- [Sitemap](${base}/sitemap.xml)
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  })
}
