#!/usr/bin/env node
/**
 * Validate production env when running on Vercel (build or runtime).
 * Local dev may use localhost; Vercel Production must use https://.
 */
import { loadEnvFile } from "./lib/env.mjs"

loadEnvFile()

function fail(message) {
  console.error(`FAIL  ${message}`)
  process.exit(1)
}

const vercel = process.env.VERCEL === "1"
const vercelEnv = process.env.VERCEL_ENV

if (!vercel || vercelEnv !== "production") {
  console.log("ok    check:vercel-env (skipped — not Vercel Production)")
  process.exit(0)
}

const siteUrl = process.env.PUBLIC_SITE_URL?.trim()
if (!siteUrl) {
  fail("PUBLIC_SITE_URL is required on Vercel Production")
}

let parsed
try {
  parsed = new URL(siteUrl)
} catch {
  fail(`PUBLIC_SITE_URL is not a valid URL: ${siteUrl}`)
}

const host = parsed.hostname.toLowerCase()
if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
  fail(
    `PUBLIC_SITE_URL must not point at ${host} in production (got ${siteUrl})`,
  )
}

if (parsed.protocol !== "https:") {
  fail(`PUBLIC_SITE_URL must use https in production (got ${siteUrl})`)
}

if (!process.env.PUBLIC_SITE_NAME?.trim()) {
  fail("PUBLIC_SITE_NAME is required on Vercel Production")
}

if (!process.env.ORBITYPE_API_SQL_KEY?.trim()) {
  fail("ORBITYPE_API_SQL_KEY is required on Vercel Production")
}

if (process.env.ORBITYPE_MOCK === "true") {
  fail("ORBITYPE_MOCK must be false on Vercel Production")
}

console.log("ok    check:vercel-env (Vercel Production)")
