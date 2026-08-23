import { z } from "zod"
import {
  i18nStringSchema,
  imageSrcSchema,
  orbiSchema,
  placeholderSchema,
} from "~/lib/section-schema-base"

const coffeeSchema = z.object({
  name: i18nStringSchema,
  badge: i18nStringSchema,
  origin: i18nStringSchema,
  producer: i18nStringSchema,
  specs: i18nStringSchema,
  notes: z.array(i18nStringSchema).optional(),
  roastedOn: i18nStringSchema,
  linkLabel: i18nStringSchema,
  linkHref: z.string().optional(),
  image: imageSrcSchema,
  imageLabel: placeholderSchema,
})

export const sectionCoffeesSchema = z.object({
  id: z.string().optional(),
  tag: i18nStringSchema,
  title: i18nStringSchema,
  intro: i18nStringSchema,
  hint: i18nStringSchema,
  coffees: z.array(coffeeSchema).optional(),
  ctaLabel: i18nStringSchema,
  ctaHref: z.string().optional(),
  _orbi: orbiSchema,
})

export default sectionCoffeesSchema
