import { z } from "zod"

/** Localized string map; `en` is the documented terminal fallback. */
export const i18nStringSchema = z
  .union([
    z.string(),
    z.object({ en: z.string().optional() }).catchall(z.string().optional()),
  ])
  .optional()

export const orbiSchema = z.object({
  component: z.string().min(1),
})

/** Link or button authored in the CMS. */
export const linkSchema = z.object({
  label: i18nStringSchema,
  href: z.string().optional(),
})

/** Art-direction note standing in for undelivered photography. */
export const placeholderSchema = z.string().optional()

/** Public URL or path to a delivered photograph. */
export const imageSrcSchema = z.string().optional()
