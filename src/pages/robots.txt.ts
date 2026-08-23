import type { APIRoute } from "astro"
import { siteUrl } from "~/lib/site"

export const prerender = false

/** Generative / AI crawlers — allow by default so llms.txt stays discoverable. */
const AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "Google-Extended",
  "Anthropic-AI",
  "ClaudeBot",
  "Claude-Web",
  "PerplexityBot",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
] as const

export const GET: APIRoute = async () => {
  const base = siteUrl()
  const noindex = process.env["NOINDEX"] === "true"

  if (noindex) {
    const body = `User-agent: *
Disallow: /

Sitemap: ${base}/sitemap.xml
`
    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300",
      },
    })
  }

  const aiBlocks = AI_USER_AGENTS.map(
    (agent) => `User-agent: ${agent}\nAllow: /`,
  ).join("\n\n")

  const body = `${aiBlocks}

User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
LLMs: ${base}/llms.txt
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  })
}
