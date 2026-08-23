import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  linkSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

export const sectionHeroSchema = z.object({
  tag: i18nStringSchema,
  title: i18nStringSchema,
  subtitle: i18nStringSchema,
  lead: i18nStringSchema,
  primaryCta: linkSchema.optional(),
  secondaryCta: linkSchema.optional(),
  backgroundImage: imageSrcSchema,
  backgroundLabel: placeholderSchema,
  header: z
    .object({
      brandName: z.string().optional(),
      logoLetter: z.string().optional(),
      navLinks: z.array(linkSchema).optional(),
      ctaLabel: i18nStringSchema,
      ctaHref: z.string().optional(),
    })
    .optional(),
  _orbi: orbiSchema,
})

export default sectionHeroSchema
