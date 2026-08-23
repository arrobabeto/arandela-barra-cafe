import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

export const sectionTeamSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  paragraphs: z.array(i18nStringSchema).optional(),
  members: z
    .array(
      z.object({
        name: i18nStringSchema,
        badge: i18nStringSchema,
        role: i18nStringSchema,
        image: imageSrcSchema,
        imageLabel: placeholderSchema,
      }),
    )
    .optional(),
  linkLabel: i18nStringSchema,
  linkHref: z.string().optional(),
  _orbi: orbiSchema,
})

export default sectionTeamSchema
