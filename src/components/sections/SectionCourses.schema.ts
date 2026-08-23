import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  orbiSchema,
} from "~/lib/section-schema-base"

export const sectionCoursesSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  paragraphs: z.array(i18nStringSchema).optional(),
  events: z
    .array(
      z.object({
        title: i18nStringSchema,
        image: imageSrcSchema,
        reserveLabel: i18nStringSchema,
        reserveHref: z.string().optional(),
        infoLabel: i18nStringSchema,
        infoHref: z.string().optional(),
      }),
    )
    .optional(),
  _orbi: orbiSchema,
})

export default sectionCoursesSchema
