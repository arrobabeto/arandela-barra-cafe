#!/usr/bin/env node
/**
 * Import sanitize-html in Node (same path as Vercel serverless).
 * Fails when htmlparser2 is ESM-only and loaded via require() — see D-28.
 */
import sanitizeHtml from "sanitize-html"

const out = sanitizeHtml("<p>ok</p>")
if (out !== "<p>ok</p>") {
  console.error(`FAIL  sanitize-html returned unexpected output: ${out}`)
  process.exit(1)
}

console.log("ok    check:sanitize (Node runtime)")
