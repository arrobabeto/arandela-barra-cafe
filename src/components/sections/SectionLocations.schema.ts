import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  linkSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

export const sectionLocationsSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  lead: i18nStringSchema,
  branches: z
    .array(
      z.object({
        name: i18nStringSchema,
        address: i18nStringSchema,
        hours: i18nStringSchema,
        hoursBadge: i18nStringSchema,
        description: i18nStringSchema,
        imageLabel: placeholderSchema,
        image: imageSrcSchema,
        badge: i18nStringSchema,
        pending: z.boolean().optional(),
        primaryAction: linkSchema.optional(),
        actions: z.array(linkSchema).optional(),
      }),
    )
    .optional(),
  mapLabel: placeholderSchema,
  mapEmbedUrl: z.string().optional(),
  _orbi: orbiSchema,
})

export default sectionLocationsSchema
