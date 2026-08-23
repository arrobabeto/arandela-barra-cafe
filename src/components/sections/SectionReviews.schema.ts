import { z } from "zod"
import { i18nStringSchema, orbiSchema } from "~/lib/section-schema-base"

export const sectionReviewsSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  reviews: z
    .array(
      z.object({
        quote: i18nStringSchema,
        author: i18nStringSchema,
        source: i18nStringSchema,
        rating: z.number().int().min(0).max(5).optional(),
      }),
    )
    .optional(),
  summary: i18nStringSchema,
  linkLabel: i18nStringSchema,
  linkHref: z.string().optional(),
  _orbi: orbiSchema,
})

export default sectionReviewsSchema
