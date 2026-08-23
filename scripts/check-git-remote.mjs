#!/usr/bin/env node
/**
 * Warn when git origin does not match template.lock.json canonicalRepository.
 * Use --strict to fail (e.g. pre-deploy checks).
 */
import fs from "node:fs"
import { execSync } from "node:child_process"

const strict = process.argv.includes("--strict")

function normalizeRepo(url) {
  if (!url) return null
  let s = url.trim().replace(/\.git$/, "")
  s = s.replace(/^git@github.com:/, "https://github.com/")
  try {
    const u = new URL(s)
    const parts = u.pathname.replace(/^\//, "").split("/").filter(Boolean)
    if (parts.length >= 2) {
      return `${parts[0]}/${parts[1]}`.toLowerCase()
    }
  } catch {
    // fall through
  }
  const slash = s.match(/github\.com[/:]([^/]+)\/([^/]+)/i)
  if (slash) return `${slash[1]}/${slash[2]}`.toLowerCase()
  return s.toLowerCase()
}

if (!fs.existsSync("template.lock.json")) {
  console.log("ok    check:git-remote (no template.lock.json — skipped)")
  process.exit(0)
}

const lock = JSON.parse(fs.readFileSync("template.lock.json", "utf8"))
const canonical = lock.canonicalRepository
if (!canonical) {
  console.log(
    "ok    check:git-remote (no canonicalRepository in lock — skipped)",
  )
  process.exit(0)
}

let origin = null
try {
  origin = execSync("git remote get-url origin", { encoding: "utf8" }).trim()
} catch {
  const msg = "could not read git remote origin"
  if (strict) {
    console.error(`FAIL  ${msg}`)
    process.exit(1)
  }
  console.warn(`warn  ${msg}`)
  process.exit(0)
}

const expected = normalizeRepo(canonical)
const actual = normalizeRepo(origin)

if (expected !== actual) {
  const msg = `git origin (${actual}) does not match template.lock canonicalRepository (${expected})`
  if (strict) {
    console.error(`FAIL  ${msg}`)
    process.exit(1)
  }
  console.warn(`warn  ${msg}`)
  process.exit(0)
}

console.log("ok    check:git-remote")
