export type SeoAlternate = {
  hreflang: string
  href: string
}

export type SeoData = {
  title: string
  description: string
  keywords: string[]
  canonical: string
  alternates: SeoAlternate[]
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogType: string
  twitterCard: string
  twitterSite: string
  twitterCreator: string
  jsonLd: Record<string, unknown>
}

/** CMS `page.head.locations` — confirmed NAP only; omit unverified hours. */
export type SeoLocation = {
  name: string
  streetAddress: string
  addressLocality: string
  addressRegion?: string
  postalCode?: string
  addressCountry?: string
  telephone?: string
  url?: string
}

/** CMS `page.head.faqs` — only when answers are visible on the page. */
export type SeoFaq = {
  question: string
  answer: string
}
