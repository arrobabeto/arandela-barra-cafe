import { z } from "zod"
import { i18nStringSchema, orbiSchema } from "~/lib/section-schema-base"

export const sectionTrustBarSchema = z.object({
  items: z
    .array(z.object({ text: i18nStringSchema, sub: i18nStringSchema }))
    .optional(),
  _orbi: orbiSchema,
})

export default sectionTrustBarSchema
