import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

export const sectionAwardsSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  paragraphs: z.array(i18nStringSchema).optional(),
  milestones: z
    .array(
      z.object({
        year: i18nStringSchema,
        text: i18nStringSchema,
        title: i18nStringSchema,
        badge: i18nStringSchema,
        variant: z.enum(["default", "highlight", "pending"]).optional(),
      }),
    )
    .optional(),
  image: imageSrcSchema,
  imageLabel: placeholderSchema,
  _orbi: orbiSchema,
})

export default sectionAwardsSchema
