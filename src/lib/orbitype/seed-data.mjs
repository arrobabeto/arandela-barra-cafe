/** Starter CMS rows — single source for mock mode and `pnpm run cms:seed`. */

const now = () => new Date().toISOString()

export function buildSeedPages({
  hasSqlKeyConfigured = false,
  apiKeysUrl = "https://app.orbitype.com/settings/api-keys",
} = {}) {
  void hasSqlKeyConfigured
  void apiKeysUrl

  return [
    {
      id: "seed-home",
      slug: "home",
      title: {
        en: "Home",
        es: "Inicio",
      },
      lead: {
        en: "Specialty coffee in the heart of San Luis Potosí.",
        es: "Café de especialidad en el corazón de San Luis Potosí.",
      },
      img: "",
      keywords: ["café", "especialidad", "san luis potosí", "arandela"],
      head: {},
      created_at: now(),
      updated_at: now(),
      sections: [
        {
          title: {
            en: "Arandela Barra de Café",
            es: "Arandela Barra de Café",
          },
          lead: {
            en: "A specialty coffee bar in San Luis Potosí, SLP. Carefully sourced beans, precise extraction, and a welcoming space to enjoy every cup.",
            es: "Barra de café de especialidad en San Luis Potosí, SLP. Granos seleccionados, extracción precisa y un espacio para disfrutar cada taza.",
          },
          ctaLabel: {
            en: "Our story",
            es: "Nuestra historia",
          },
          ctaHref: "/posts",
          img: "",
          _orbi: { component: "SectionHero" },
        },
      ],
    },
  ]
}

export function buildSeedPosts() {
  return [
    {
      id: "seed-post-1",
      title: {
        en: "What is specialty coffee?",
        es: "¿Qué es el café de especialidad?",
      },
      lead: {
        en: "<p>At Arandela we work with traceable beans and careful roasting to highlight every origin.</p>",
        es: "<p>En Arandela trabajamos con granos trazables y tueste cuidadoso para resaltar cada origen.</p>",
      },
      img: "",
      status: {
        options: ["draft", "review", "published"],
        value: "published",
      },
      keywords: ["café", "especialidad", "origen"],
      created_at: now(),
      updated_at: now(),
      sections: [
        {
          title: {
            en: "From origin to cup",
            es: "Del origen a la taza",
          },
          content: {
            en: "<p>Specialty coffee starts with quality at the source: altitude, variety, processing, and roasting. At Arandela Barra de Café we choose beans that tell a story and prepare them with precision so you taste every note.</p>",
            es: "<p>El café de especialidad empieza con calidad en origen: altitud, variedad, proceso y tueste. En Arandela Barra de Café elegimos granos con historia y los preparamos con precisión para que notes cada matiz.</p>",
          },
          _orbi: { component: "SectionProse" },
        },
      ],
    },
  ]
}
