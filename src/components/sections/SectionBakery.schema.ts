import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

export const sectionBakerySchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  paragraphs: z.array(i18nStringSchema).optional(),
  linkLabel: i18nStringSchema,
  linkHref: z.string().optional(),
  imageLabel: placeholderSchema,
  image: imageSrcSchema,
  products: z
    .array(
      z.object({
        name: i18nStringSchema,
        badge: i18nStringSchema,
        description: i18nStringSchema,
        pairing: i18nStringSchema,
        imageLabel: placeholderSchema,
        image: imageSrcSchema,
      }),
    )
    .optional(),
  _orbi: orbiSchema,
})

export default sectionBakerySchema
