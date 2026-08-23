/**
 * Starter CMS rows — single source for mock mode and `pnpm run cms:seed`.
 *
 * Copy and structure mirror the Figma frame "Arandela — Landing Desktop 1440".
 *
 * content-placeholder-ok: "Provisional", "Pendiente" and "Datos provisionales"
 * are approved status labels from the design — they tell a visitor the data is
 * unconfirmed rather than pretending it is final. The "[Foto: …]" strings are
 * art-direction notes standing in for photography that has not been delivered.
 */

const now = () => new Date().toISOString()

const es = (value) => ({ es: value })

function heroSection() {
  return {
    tag: es("Barra de café & Tostaduría"),
    title: es("El café es pausa, es memoria, es oficio y origen."),
    subtitle: es("Café de especialidad y tueste propio en San Luis Potosí"),
    lead: es(
      "Tostamos nuestro grano, competimos en barismo y horneamos el pan que lo acompaña. Tres barras en la ciudad, la misma taza.",
    ),
    primaryCta: { label: es("Visítanos"), href: "#sucursales" },
    secondaryCta: { label: es("Conoce nuestros cafés"), href: "#cafes" },
    backgroundImage: "/images/hero-barra.jpg",
    backgroundLabel:
      "Barista preparando café de especialidad en la barra de Arandela en San Luis Potosí",
    header: {
      brandName: "Arandela",
      logoLetter: "A",
      navLinks: [
        { label: es("Nuestro café"), href: "#cafes" },
        { label: es("Panadería"), href: "#panaderia" },
        { label: es("Cursos"), href: "#cursos" },
        { label: es("Equipo"), href: "#equipo" },
        { label: es("Sucursales"), href: "#sucursales" },
      ],
      ctaLabel: es("Visítanos"),
      ctaHref: "#sucursales",
    },
    _orbi: { component: "SectionHero" },
  }
}

function trustSection() {
  return {
    items: [
      {
        text: es("4.8 en Facebook · 4.3 en Google"),
        sub: es("más de 200 reseñas"),
      },
      { text: es("3 sucursales"), sub: es("en San Luis Potosí") },
      { text: es("Tostador propio"), sub: es("desde 2015") },
      { text: es("Campeón Nacional"), sub: es("Barista 2014 y 2015") },
    ],
    _orbi: { component: "SectionTrustBar" },
  }
}

function philosophySection() {
  return {
    id: "especialidad",
    tag: es("Nuestra filosofía"),
    title: es("¿Qué es el café de especialidad y por qué se nota en la taza?"),
    paragraphs: [
      es(
        "El café de especialidad es aquel que alcanza 80 puntos o más en la escala de 100 de la Specialty Coffee Association, con grano seleccionado a mano y origen trazado hasta el productor. En Arandela damos un paso más: lo tostamos nosotros, aquí en San Luis Potosí.",
      ),
      es(
        "Eso cambia lo que llega a tu mesa. Sabemos de qué finca viene cada lote, en qué fecha se tostó y a qué perfil lo llevamos. Cuando el café es fresco y está bien extraído, no necesita azúcar para saber bien.",
      ),
    ],
    image: "/images/filosofia-entrada.jpg",
    imageLabel:
      "Entrada de Arandela Barra de Café: escalera con murales y el letrero de la barra",
    cards: [
      {
        title: es("Origen con nombre"),
        text: es(
          "Cada lote tiene productor, región, varietal y proceso. Nada de café de la casa sin apellido.",
        ),
      },
      {
        title: es("Tueste propio"),
        text: es(
          "Tostamos en nuestro taller y publicamos la fecha. El café llega a su mejor momento entre 7 y 21 días después del tueste.",
        ),
      },
      {
        title: es("Recetas calibradas"),
        text: es(
          "Pesamos, cronometramos y ajustamos la molienda cada día. La misma taza, martes o domingo.",
        ),
      },
      {
        title: es("Carta viva"),
        text: es(
          "La cosecha cambia y la carta cambia con ella. Siempre hay algo nuevo que probar.",
        ),
      },
    ],
    _orbi: { component: "SectionPhilosophy" },
  }
}

function coffeesSection() {
  return {
    id: "cafes",
    tag: es("Nuestros granos"),
    title: es("Conoce nuestros cafés de origen"),
    intro: es(
      "Trabajamos con productores mexicanos y rotamos los lotes según la cosecha. Cada café que servimos tiene ficha: de dónde viene, quién lo cultivó, cómo se procesó y a qué sabe.",
    ),
    hint: es(
      "Si no sabes por dónde empezar, pregúntale a quien está en la barra. Para eso está.",
    ),
    coffees: [
      {
        name: es("Finca El Estribo"),
        badge: es("Provisional"),
        origin: es("Veracruz · Coatepec"),
        producer: es("Productor: Familia Valdivia"),
        specs: es("Caturra / Típica · Lavado · 1,350 msnm"),
        notes: [es("Durazno"), es("Piloncillo"), es("Té Negro")],
        roastedOn: es("Tostado el: 14 de Octubre"),
        linkLabel: es("Ver ficha completa"),
        linkHref: "#cafes",
        image: "/images/cafes/el-estribo.jpg",
        imageLabel:
          "Bolsa de café de origen El Estribo tostado en Arandela, San Luis Potosí",
      },
      {
        name: es("Yoloxochitl"),
        badge: es("Provisional"),
        origin: es("Oaxaca · Sierra Sur"),
        producer: es("Productora: Hermelinda Cruz"),
        specs: es("Pluma Hidalgo · Lavado · 1,600 msnm"),
        notes: [es("Miel"), es("Naranja Dulce"), es("Chocolate")],
        roastedOn: es("Tostado el: 12 de Octubre"),
        linkLabel: es("Ver ficha completa"),
        linkHref: "#cafes",
        image: "/images/cafes/yoloxochitl.jpg",
        imageLabel:
          "Bolsa de café de origen Yoloxochitl tostado en Arandela, San Luis Potosí",
      },
      {
        name: es("La Concordia"),
        badge: es("Provisional"),
        origin: es("Chiapas · Frailesca"),
        producer: es("Productor: Alberto Pérez"),
        specs: es("Bourbon · Natural · 1,500 msnm"),
        notes: [es("Frutos Rojos"), es("Cacao"), es("Vino Tinto")],
        roastedOn: es("Tostado el: 15 de Octubre"),
        linkLabel: es("Ver ficha completa"),
        linkHref: "#cafes",
        image: "/images/cafes/la-concordia.jpg",
        imageLabel:
          "Bolsa de café de origen La Concordia tostado en Arandela, San Luis Potosí",
      },
    ],
    ctaLabel: es("Ver todos nuestros cafés"),
    ctaHref: "#cafes",
    _orbi: { component: "SectionCoffees" },
  }
}

function bakerySection() {
  return {
    id: "panaderia",
    tag: es("Hecho en casa"),
    title: es("Panadería de casa, pensada para el café"),
    paragraphs: [
      es(
        "Horneamos aquí mismo. Tartas, panqués, madeleines y brownies que no son un extra del menú: están hechos para acompañar lo que servimos en la barra.",
      ),
      es(
        "También hay opciones saladas para cuando el café es desayuno y no postre. Pregunta qué salió del horno hoy.",
      ),
    ],
    linkLabel: es("Ver la panadería"),
    linkHref: "#panaderia",
    image: "/images/panaderia-sandwich.jpg",
    imageLabel:
      "Sándwich artesanal y café con latte art en Arandela Barra de Café",
    products: [
      {
        name: es("Tarta de Higo Estacional"),
        badge: es("Datos provisionales"),
        description: es(
          "Higos frescos de la región sobre base de pasta sablée crujiente y crema de almendras.",
        ),
        pairing: es("Maridaje sugerido: Espresso de Oaxaca de notas dulces."),
        image: "/images/panaderia/tarta-higo.jpg",
        imageLabel: "Tarta de higo templada sobre plato de cerámica",
      },
      {
        name: es("Scone Salado de Hierbas & Queso"),
        badge: es("Datos provisionales"),
        description: es(
          "Hojaldrado y tierno, con infusión de romero fresco y queso madurado local de cabra.",
        ),
        pairing: es("Maridaje sugerido: Americano caliente de tueste medio."),
        image: "/images/panaderia/scone-hierbas.jpg",
        imageLabel: "Scone dorado saliendo del horno de Arandela",
      },
      {
        name: es("Brownie de Chocolate Oaxaqueño"),
        badge: es("Datos provisionales"),
        description: es(
          "Elaborado con cacao de origen, de centro denso y húmedo con sutiles notas especiadas.",
        ),
        pairing: es(
          "Maridaje sugerido: Filtrado V60 de Chiapas (método limpio).",
        ),
        image: "/images/panaderia/brownie-cacao.jpg",
        imageLabel: "Brownie denso espolvoreado con cacao",
      },
    ],
    _orbi: { component: "SectionBakery" },
  }
}

function teamSection() {
  return {
    id: "equipo",
    tag: es("Nuestro Equipo"),
    title: es("¿Quién está detrás de la barra?"),
    paragraphs: [
      es(
        "Gente que compite, que estudia el grano y que te va a preguntar cómo lo tomas. Nuestros baristas se preparan para campeonatos nacionales y esa exigencia se queda en el servicio diario.",
      ),
      es(
        "No hay examen de entrada. Si es tu primera vez en una barra de especialidad, dilo: te ayudamos a encontrar tu taza.",
      ),
    ],
    members: [
      {
        name: es("Carlos Mendoza"),
        badge: es("Provisional"),
        role: es("Líder de Barra / Control de Calidad"),
        image: "/images/equipo/carlos-mendoza.jpg",
        imageLabel:
          "Barista de Arandela preparando café filtrado en la barra de San Luis Potosí",
      },
      {
        name: es("Sofía Valenzuela"),
        badge: es("Provisional"),
        role: es("Tostadora Senior / Barista Competidora"),
        image: "/images/equipo/sofia-valenzuela.jpg",
        imageLabel:
          "Barista de Arandela preparando café filtrado en la barra de San Luis Potosí",
      },
      {
        name: es("Mateo Ruiz"),
        badge: es("Provisional"),
        role: es("Especialista en Filtrados y Métodos"),
        image: "/images/equipo/mateo-ruiz.jpg",
        imageLabel:
          "Barista de Arandela preparando café filtrado en la barra de San Luis Potosí",
      },
    ],
    _orbi: { component: "SectionTeam" },
  }
}

function awardsSection() {
  return {
    id: "premios",
    tag: es("Logros y Competencia"),
    title: es("Barismo de competencia, desde San Luis Potosí"),
    paragraphs: [
      es(
        "En Arandela competimos a nivel nacional e internacional: campeonatos de barista y brew bar en México, World Barista Championship y World Brewers Cup. En 2024 sumamos la certificación como Juez Mundial de Competencias de Baristas.",
      ),
      es(
        "Lo que aprendemos compitiendo vuelve completo a la barra: en la calibración, en la carta y en cómo te explicamos lo que estás tomando.",
      ),
    ],
    milestones: [
      {
        year: es("2014"),
        text: es("Campeón Nacional Barista"),
        badge: es("Nacional"),
      },
      {
        year: es("2015"),
        title: es("Campeón Nacional Barista"),
        text: es("Título oficial nacional"),
        badge: es("Nacional"),
        variant: "highlight",
      },
      {
        year: es("2015"),
        text: es("World Barista Championship · Seattle, WA, EUA"),
        badge: es("Internacional"),
      },
      {
        year: es("2016"),
        text: es("World Barista Championship · Dublín, Irlanda"),
        badge: es("Internacional"),
      },
      {
        year: es("2017"),
        text: es("Subcampeón Nacional Brew Bar"),
        badge: es("Nacional"),
      },
      {
        year: es("2017"),
        text: es("Finalista World Barista Competition · Harbin, China"),
        badge: es("Internacional"),
      },
      {
        year: es("2022"),
        text: es("Campeón Nacional Brew Bar"),
        badge: es("Nacional"),
      },
      {
        year: es("2023"),
        text: es("World Brewers Cup · Atenas, Grecia"),
        badge: es("Internacional"),
      },
      {
        year: es("2024"),
        text: es("Certificación Juez Mundial · Competencias de Baristas"),
        badge: es("Internacional"),
      },
    ],
    image: "/images/premios-equipo.jpg",
    imageLabel:
      "Equipo de Arandela en el Mexico Barista Championship 2025, San Luis Potosí",
    _orbi: { component: "SectionAwards" },
  }
}

function coursesSection() {
  const reserve = es("Reservar mi lugar")
  const info = es("Más info")

  return {
    id: "cursos",
    tag: es("Cursos y eventos"),
    title: es("Talleres, charlas y celebraciones en nuestra barra"),
    paragraphs: [
      es(
        "Abrimos la barra para enseñar, conversar y festejar. Aquí encontrarás talleres de arte latte, noches de charla y los aniversarios de Arandela.",
      ),
      es(
        "Cupos limitados. Reserva tu lugar o pide más información; pronto conectaremos estos botones con el flujo real de inscripción.",
      ),
    ],
    events: [
      {
        title: es("Taller Arte Latte Principiantes · 19 de abril 2025"),
        image: "/images/eventos/taller-arte-latte-principiantes.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
      {
        title: es("Taller de Arte Latte con Miriam Aldana · 3 y 5 de octubre"),
        image: "/images/eventos/taller-arte-latte-miriam.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
      {
        title: es(
          "Noche de Libres Pensadores · El caso del paisaje sonoro · 10 de marzo",
        ),
        image: "/images/eventos/noche-libres-pensadores.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
      {
        title: es("5.º Aniversario Arandela · 7 de marzo"),
        image: "/images/eventos/5-aniversario.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
      {
        title: es("4.º Aniversario Arandela · 16 de febrero"),
        image: "/images/eventos/4-aniversario.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
      {
        title: es("3.er Aniversario Arandela · 10 de febrero"),
        image: "/images/eventos/3-aniversario.jpg",
        reserveLabel: reserve,
        reserveHref: "#",
        infoLabel: info,
        infoHref: "#",
      },
    ],
    _orbi: { component: "SectionCourses" },
  }
}

function reviewsSection() {
  return {
    id: "resenas",
    tag: es("Comunidad Arandela"),
    title: es("Lo que dicen quienes ya vinieron"),
    reviews: [
      {
        rating: 5,
        quote: es(
          "\u201CMi café favorito en la ciudad. Gran calidad, ambiente tranquilo y personal servicial.\u201D",
        ),
        author: es("Cliente de Tripadvisor"),
        source: es("Diciembre 2025"),
      },
      {
        rating: 5,
        quote: es(
          "\u201CBaristas con habilidad que personalizan la preparación de tu café.\u201D",
        ),
        author: es("Sandra E."),
        source: es("Reseña en Tripadvisor"),
      },
      {
        rating: 5,
        quote: es(
          "\u201CMuy buen café con preparación cuidadosa, diversidad de tostados regionales y personal amable.\u201D",
        ),
        author: es("Reseña Destacada"),
        source: es("Tripadvisor"),
      },
    ],
    summary: es(
      "4.8 en Facebook y 4.3 en Google, con más de 200 reseñas de nuestra comunidad.",
    ),
    linkLabel: es("Déjanos la tuya"),
    linkHref: "#resenas",
    _orbi: { component: "SectionReviews" },
  }
}

function locationsSection() {
  return {
    id: "sucursales",
    tag: es("Encuéntranos"),
    title: es("Nuestras tres sucursales en San Luis Potosí"),
    lead: es(
      "Tres barras, tres ambientes, el mismo café. Elige la que te queda de paso.",
    ),
    branches: [
      {
        name: es("Arandela Himalaya"),
        address: es("Cordillera de los Himalaya 250, esquina Sierra Leona"),
        hours: es("Horario: Lun a Vie 8:00–23:00 · Sáb y Dom 17:00–23:00"),
        description: es(
          "Nuestra barra original, en la zona de Lomas. Espacio amplio y luz cálida hasta la noche: la sucursal para quedarse a trabajar o a platicar sin prisa.",
        ),
        image: "/images/sucursal-himalaya.jpg",
        imageLabel:
          "Detalle de celosía de barro y maceta en Arandela Himalaya, San Luis Potosí",
        primaryAction: { label: es("Cómo llegar"), href: "#sucursales" },
        actions: [
          { label: es("Llamar"), href: "tel:+524449620508" },
          { label: es("WhatsApp"), href: "#sucursales" },
        ],
      },
      {
        name: es("Arandela Casa Maka"),
        address: es("José María Morelos 1030, Centro Histórico"),
        hours: es("Horario: Pendiente"),
        hoursBadge: es("Pendiente"),
        description: es(
          "A unas cuadras del corazón del Centro, dentro de Casa Maka. La parada natural si andas de paseo por el primer cuadro de la ciudad.",
        ),
        image: "/images/sucursal-casa-maka.jpg",
        imageLabel:
          "Muro de celosía de barro en Arandela Casa Maka, Centro Histórico de San Luis Potosí",
        primaryAction: { label: es("Cómo llegar"), href: "#sucursales" },
        actions: [{ label: es("WhatsApp"), href: "#sucursales" }],
      },
      {
        pending: true,
        badge: es("Tercera sucursal"),
        name: es("Datos por confirmar"),
        description: es(
          "Estamos preparando una nueva barra para estar más cerca de ti. Muy pronto anunciaremos la ubicación exacta y fechas de apertura.",
        ),
        primaryAction: { label: es("Próximamente") },
      },
    ],
    mapLabel: "Mapa de sucursales de Arandela en San Luis Potosí",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4744.861430950525!2d-101.02148302377726!3d22.13380177980667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842a98dbbf779e61%3A0xf6c21f15237b24b5!2sArandela%20Barra%20de%20Caf%C3%A9!5e1!3m2!1ses-419!2smx!4v1787453121205!5m2!1ses-419!2smx",
    _orbi: { component: "SectionLocations" },
  }
}

function footerSection() {
  return {
    addresses: [
      {
        name: es("Arandela Himalaya"),
        lines: [
          es(
            "Cordillera de los Himalaya 250, esq. Sierra Leona, San Luis Potosí, S.L.P., C.P. 78294",
          ),
          es("Tel. +52 444 962 0508"),
        ],
      },
      {
        name: es("Arandela Casa Maka"),
        lines: [
          es(
            "José María Morelos 1030, Centro Histórico, San Luis Potosí, S.L.P., C.P. 78000",
          ),
        ],
      },
      {
        name: es("Arandela 3"),
        badge: es("Próximamente"),
        muted: true,
        lines: [
          es(
            "Tercera sucursal en San Luis Potosí, datos por confirmar muy pronto.",
          ),
        ],
      },
    ],
    columns: [
      {
        title: es("Enlaces"),
        links: [
          { label: es("Nuestro café"), href: "#cafes" },
          { label: es("Panadería"), href: "#panaderia" },
          { label: es("Cursos"), href: "#cursos" },
          { label: es("Sucursales"), href: "#sucursales" },
          { label: es("Nosotros"), href: "#equipo" },
          { label: es("Contacto"), href: "#sucursales" },
        ],
      },
      {
        title: es("Redes"),
        links: [
          { label: es("Instagram"), href: "#resenas" },
          { label: es("Facebook"), href: "#resenas" },
          { label: es("TikTok"), href: "#resenas" },
        ],
      },
    ],
    notes: [
      es("Tostamos en San Luis Potosí desde 2015."),
      es("Copyright © 2026 Arandela S.A. de C.V."),
    ],
    legalLabel: es("Aviso de privacidad"),
    legalHref: "#sucursales",
    _orbi: { component: "SectionFooter" },
  }
}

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
      title: es("Arandela Barra de Café"),
      lead: es(
        "Barra de café de especialidad con tueste propio en San Luis Potosí. Baristas de competencia, panadería de casa y 3 sucursales. Te esperamos.",
      ),
      img: "",
      keywords: [
        "café de especialidad San Luis Potosí",
        "cafetería San Luis Potosí",
        "barra de café SLP",
        "tostador de café San Luis Potosí",
        "café en grano San Luis Potosí",
      ],
      head: {
        title: "Café de Especialidad en San Luis Potosí | Arandela",
        description:
          "Barra de café de especialidad con tueste propio en San Luis Potosí. Baristas de competencia, panadería de casa y 3 sucursales. Te esperamos.",
        ogTitle: "Arandela — Café de especialidad en San Luis Potosí",
        ogDescription:
          "Tostamos nuestro café, competimos en barismo y horneamos el pan que lo acompaña. Tres barras en San Luis Potosí.",
        // Confirmed NAP only. Omit unverified hours and the third branch until
        // client data lands. sameAs URLs come from PUBLIC_ORGANIZATION_SAME_AS.
        // FAQPage schema is supported via head.faqs when a visible FAQ ships.
        locations: [
          {
            name: "Arandela Himalaya",
            streetAddress:
              "Cordillera de los Himalaya 250, esquina Sierra Leona",
            addressLocality: "San Luis Potosí",
            addressRegion: "S.L.P.",
            postalCode: "78294",
            addressCountry: "MX",
            telephone: "+52-444-962-0508",
          },
          {
            name: "Arandela Casa Maka",
            streetAddress: "José María Morelos 1030, Centro Histórico",
            addressLocality: "San Luis Potosí",
            addressRegion: "S.L.P.",
            postalCode: "78000",
            addressCountry: "MX",
          },
        ],
      },
      created_at: now(),
      updated_at: now(),
      sections: [
        heroSection(),
        trustSection(),
        philosophySection(),
        coffeesSection(),
        bakerySection(),
        teamSection(),
        awardsSection(),
        coursesSection(),
        reviewsSection(),
        locationsSection(),
        footerSection(),
      ],
    },
  ]
}

export function buildSeedPosts() {
  return [
    {
      id: "seed-post-1",
      title: es("¿Qué es el café de especialidad?"),
      lead: es(
        "<p>En Arandela trabajamos con granos trazables y tueste cuidadoso para resaltar cada origen.</p>",
      ),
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
          title: es("Del origen a la taza"),
          content: es(
            "<p>El café de especialidad empieza con calidad en origen: altitud, variedad, proceso y tueste. En Arandela Barra de Café elegimos granos con historia y los preparamos con precisión para que notes cada matiz.</p>",
          ),
          _orbi: { component: "SectionProse" },
        },
      ],
    },
  ]
}
