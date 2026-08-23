import type { Locale } from "~/config/locales"
import { LOCALES, DEFAULT_LOCALE } from "~/config/locales"
import { translate } from "~/lib/i18n"
import { localePath } from "~/lib/i18n"
import { stripHtml } from "~/lib/sanitize"
import { buildPageJsonLd, stringHead } from "~/lib/seo-jsonld"
import type { SeoAlternate, SeoData } from "~/lib/seo-types"
import {
  absoluteUrl,
  organizationLogo,
  organizationName,
  siteDescription,
  siteName,
} from "~/lib/site"
import type { Page } from "~/types/page"
import type { Post } from "~/types/post"

export type {
  SeoAlternate,
  SeoData,
  SeoFaq,
  SeoLocation,
} from "~/lib/seo-types"

function truncate(text: string, max: number): string {
  const clean = text.trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, max - 1).trimEnd()}…`
}

export function buildPageSeo(options: {
  page: Page
  locale: Locale
  path: string
}): SeoData {
  const { page, locale, path } = options
  const headOverride =
    page.head && typeof page.head === "object" ? page.head : {}

  const titleFallback = truncate(
    translate(page.title, locale) || siteName(),
    60,
  )
  const title = truncate(stringHead(headOverride, "title") ?? titleFallback, 60)

  const rawDescription =
    stringHead(headOverride, "description") ||
    translate(page.lead, locale) ||
    siteDescription()
  const description = truncate(stripHtml(rawDescription), 156)

  const ogTitle = truncate(stringHead(headOverride, "ogTitle") ?? title, 60)
  const ogDescription = truncate(
    stripHtml(stringHead(headOverride, "ogDescription") ?? description),
    156,
  )

  const keywords = Array.isArray(page.keywords)
    ? page.keywords.map(String).filter((k) => k && k !== "...")
    : []

  const canonical = absoluteUrl(path)
  const isHome = page.slug === "home" || path === "/" || path === ""
  const alternates: SeoAlternate[] = LOCALES.map((loc) => ({
    hreflang: loc,
    href: absoluteUrl(localePath(loc, page.slug)),
  }))
  alternates.push({
    hreflang: "x-default",
    href: absoluteUrl(localePath(DEFAULT_LOCALE, page.slug)),
  })

  const ogImage = page.img
    ? absoluteUrl(page.img)
    : absoluteUrl(
        `/api/og/page?title=${encodeURIComponent(ogTitle)}&description=${encodeURIComponent(ogDescription)}`,
      )

  return {
    title,
    description,
    keywords,
    canonical,
    alternates,
    ogTitle,
    ogDescription,
    ogImage,
    ogType: "website",
    twitterCard: "summary_large_image",
    twitterSite: "",
    twitterCreator: "",
    jsonLd: buildPageJsonLd({
      title,
      description,
      canonical,
      path,
      isHome,
      head: headOverride,
      createdAt: page.created_at,
      updatedAt: page.updated_at,
    }),
  }
}

export function buildPostSeo(options: {
  post: Post
  locale: Locale
  path: string
}): SeoData {
  const { post, locale, path } = options
  const title = truncate(translate(post.title, locale) || siteName(), 60)
  const description = truncate(
    stripHtml(translate(post.lead, locale) || siteDescription()),
    156,
  )
  const canonical = absoluteUrl(path)
  const ogImage = post.img
    ? absoluteUrl(post.img)
    : absoluteUrl(
        `/api/og/post?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`,
      )

  const article: Record<string, unknown> = {
    "@type": "Article",
    headline: title,
    description,
    url: canonical,
    image: ogImage,
    publisher: {
      "@type": "Organization",
      name: organizationName(),
      logo: {
        "@type": "ImageObject",
        url: organizationLogo(),
      },
    },
  }
  if (post.updated_at) article["dateModified"] = post.updated_at
  if (post.created_at) article["datePublished"] = post.created_at

  return {
    title,
    description,
    keywords: Array.isArray(post.keywords)
      ? post.keywords.map(String).filter((k) => k && k !== "...")
      : [],
    canonical,
    alternates: [
      { hreflang: locale, href: canonical },
      { hreflang: "x-default", href: canonical },
    ],
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogType: "article",
    twitterCard: "summary_large_image",
    twitterSite: "",
    twitterCreator: "",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [article],
    },
  }
}
