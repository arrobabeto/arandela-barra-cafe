#!/usr/bin/env node
import fs from "node:fs"

const LOCALES_PATH = "src/config/locales.ts"

/**
 * Read DEFAULT_LOCALE from src/config/locales.ts without a TS loader.
 */
export function readDefaultLocale() {
  const src = fs.readFileSync(LOCALES_PATH, "utf8")
  const match = src.match(/export const DEFAULT_LOCALE: Locale = "([^"]+)"/)
  if (!match) {
    throw new Error(`could not parse DEFAULT_LOCALE from ${LOCALES_PATH}`)
  }
  return match[1]
}

/**
 * First non-empty string value from an i18n object (seed dedupe fallback).
 */
export function firstI18nValue(obj) {
  if (!obj || typeof obj !== "object") return ""
  for (const value of Object.values(obj)) {
    if (typeof value === "string" && value.length > 0) return value
  }
  return ""
}
