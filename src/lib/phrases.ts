export const phrases = {
  address: { en: "Address", es: "Dirección" },
  all_rights_reserved: {
    en: "All rights reserved",
    es: "Todos los derechos reservados",
  },
  company: { en: "Company", es: "Empresa" },
  download: { en: "Download", es: "Descargar" },
  email: { en: "Email", es: "Correo electrónico" },
  first_name: { en: "First name", es: "Nombre" },
  homepage: { en: "Homepage", es: "Inicio" },
  last_name: { en: "Last name", es: "Apellido" },
  learn_more: { en: "Learn more", es: "Saber más" },
  load_more: { en: "Load more", es: "Cargar más" },
  menu: { en: "Menu", es: "Menú" },
  message: { en: "Message", es: "Mensaje" },
  page_not_found: { en: "Page not found", es: "Página no encontrada" },
  page_not_found_description: {
    en: "The page you requested does not exist.",
    es: "La página que buscas no existe.",
  },
  save: { en: "Save", es: "Guardar" },
  search: { en: "Search", es: "Buscar" },
  send: { en: "Send", es: "Enviar" },
  sent_successfully: {
    en: "Sent successfully",
    es: "Enviado correctamente",
  },
  share_content: { en: "Share content", es: "Compartir contenido" },
  subscribe: { en: "Subscribe", es: "Suscribirse" },
  subscribed_successfully: {
    en: "Subscribed successfully",
    es: "Suscripción exitosa",
  },
  posts: { en: "Posts", es: "Publicaciones" },
  read_more: { en: "Read more", es: "Leer más" },
  topic: { en: "Topic", es: "Asunto" },
  phone: { en: "Phone", es: "Teléfono" },
} as const

export type PhraseKey = keyof typeof phrases
