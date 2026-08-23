import { z } from "zod"
import {
  i18nStringSchema,
  linkSchema,
  orbiSchema,
} from "~/lib/section-schema-base"

export const sectionFooterSchema = z.object({
  addresses: z
    .array(
      z.object({
        name: i18nStringSchema,
        badge: i18nStringSchema,
        lines: z.array(i18nStringSchema).optional(),
        muted: z.boolean().optional(),
      }),
    )
    .optional(),
  columns: z
    .array(
      z.object({
        title: i18nStringSchema,
        links: z.array(linkSchema).optional(),
      }),
    )
    .optional(),
  notes: z.array(i18nStringSchema).optional(),
  legalLabel: i18nStringSchema,
  legalHref: z.string().optional(),
  _orbi: orbiSchema,
})

export default sectionFooterSchema
