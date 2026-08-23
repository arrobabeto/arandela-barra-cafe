import type { Locale } from "~/config/locales"

/**
 * Localized string keyed by configured locales. `translate()` falls back
 * locale → DEFAULT_LOCALE → en → "".
 */
export type I18nString = { [K in Locale]: string } & Record<
  string,
  string | undefined
>
