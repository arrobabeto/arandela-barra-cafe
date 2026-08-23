import {
  absoluteUrl,
  organizationLogo,
  organizationName,
  organizationSameAs,
  siteName,
  siteUrl,
} from "~/lib/site"
import type { SeoFaq, SeoLocation } from "~/lib/seo-types"

export function stringHead(
  head: Record<string, unknown>,
  key: string,
): string | undefined {
  const value = head[key]
  return typeof value === "string" && value.trim() ? value.trim() : undefined
}

export function readLocations(head: Record<string, unknown>): SeoLocation[] {
  const raw = head["locations"]
  if (!Array.isArray(raw)) return []
  const out: SeoLocation[] = []
  for (const item of raw) {
    if (!item || typeof item !== "object") continue
    const row = item as Record<string, unknown>
    const name = typeof row["name"] === "string" ? row["name"].trim() : ""
    const streetAddress =
      typeof row["streetAddress"] === "string"
        ? row["streetAddress"].trim()
        : ""
    const addressLocality =
      typeof row["addressLocality"] === "string"
        ? row["addressLocality"].trim()
        : ""
    if (!name || !streetAddress || !addressLocality) continue
    const location: SeoLocation = {
      name,
      streetAddress,
      addressLocality,
    }
    if (typeof row["addressRegion"] === "string" && row["addressRegion"]) {
      location.addressRegion = row["addressRegion"]
    }
    if (typeof row["postalCode"] === "string" && row["postalCode"]) {
      location.postalCode = row["postalCode"]
    }
    if (typeof row["addressCountry"] === "string" && row["addressCountry"]) {
      location.addressCountry = row["addressCountry"]
    }
    if (typeof row["telephone"] === "string" && row["telephone"]) {
      location.telephone = row["telephone"]
    }
    if (typeof row["url"] === "string" && row["url"]) {
      location.url = row["url"]
    }
    out.push(location)
  }
  return out
}

export function readFaqs(head: Record<string, unknown>): SeoFaq[] {
  const raw = head["faqs"]
  if (!Array.isArray(raw)) return []
  const out: SeoFaq[] = []
  for (const item of raw) {
    if (!item || typeof item !== "object") continue
    const row = item as Record<string, unknown>
    const question =
      typeof row["question"] === "string" ? row["question"].trim() : ""
    const answer = typeof row["answer"] === "string" ? row["answer"].trim() : ""
    if (!question || !answer) continue
    out.push({ question, answer })
  }
  return out
}

export function readSameAs(head: Record<string, unknown>): string[] {
  const fromHead = head["sameAs"]
  const fromEnv = organizationSameAs()
  const merged = new Set<string>()
  if (Array.isArray(fromHead)) {
    for (const value of fromHead) {
      if (typeof value === "string" && value.startsWith("http")) {
        merged.add(value)
      }
    }
  }
  for (const value of fromEnv) merged.add(value)
  return [...merged]
}

function cafeNodes(
  locations: SeoLocation[],
  parentOrgId: string,
): Record<string, unknown>[] {
  return locations.map((loc, index) => {
    const node: Record<string, unknown> = {
      "@type": "CafeOrCoffeeShop",
      "@id": `${siteUrl()}/#cafe-${index + 1}`,
      name: loc.name,
      parentOrganization: { "@id": parentOrgId },
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.streetAddress,
        addressLocality: loc.addressLocality,
        addressRegion: loc.addressRegion ?? "S.L.P.",
        postalCode: loc.postalCode,
        addressCountry: loc.addressCountry ?? "MX",
      },
    }
    if (loc.telephone) node["telephone"] = loc.telephone
    if (loc.url) node["url"] = loc.url
    return node
  })
}

function breadcrumbList(options: {
  path: string
  pageName: string
  isHome: boolean
}): Record<string, unknown> {
  const { path, pageName, isHome } = options
  const items: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: siteName(),
      item: `${siteUrl()}/`,
    },
  ]
  if (!isHome) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: pageName,
      item: absoluteUrl(path),
    })
  }
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items,
  }
}

export function buildPageJsonLd(options: {
  title: string
  description: string
  canonical: string
  path: string
  isHome: boolean
  head: Record<string, unknown>
  createdAt?: string
  updatedAt?: string
}): Record<string, unknown> {
  const {
    title,
    description,
    canonical,
    path,
    isHome,
    head,
    createdAt,
    updatedAt,
  } = options

  const orgId = `${siteUrl()}/#organization`
  const locations = readLocations(head)
  const faqs = readFaqs(head)
  const sameAs = readSameAs(head)

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: organizationName(),
    url: siteUrl(),
    logo: {
      "@type": "ImageObject",
      url: organizationLogo(),
    },
  }
  if (sameAs.length > 0) organization["sameAs"] = sameAs
  if (locations[0]?.telephone) {
    organization["telephone"] = locations[0].telephone
  }

  const webPage: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    name: title,
    description,
    url: canonical,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteUrl()}/#website`,
      name: siteName(),
      url: siteUrl(),
    },
    publisher: { "@id": orgId },
  }
  if (updatedAt) webPage["dateModified"] = updatedAt
  if (createdAt) webPage["datePublished"] = createdAt

  const graph: Record<string, unknown>[] = [
    organization,
    webPage,
    breadcrumbList({ path, pageName: title, isHome }),
    ...cafeNodes(locations, orgId),
  ]

  // FAQPage only when head.faqs is set (must match visible FAQ content).
  // Never attach aggregateRating from third-party review platforms.
  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    })
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  }
}
