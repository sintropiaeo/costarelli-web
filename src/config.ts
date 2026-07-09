// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DEL SITIO
//  Editá SOLO este archivo para cambiar datos de contacto.
//  Lo que está entre [ corchetes ] hay que completarlo.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Costarelli Telecomunicaciones",
  legal: "Costarelli Telecomunicaciones S.R.L.",
  since: 1983,
  city: "Mendoza, Argentina",

  email: "costarellitelecomunicaciones@costarellitele.com.ar",

  // Teléfono visible (formato libre)
  phoneDisplay: "[ COMPLETAR TELÉFONO ]",
  // Teléfono para el link tel: (sin espacios)
  phoneTel: "5492610000000",

  // WhatsApp en formato internacional SIN el "+" (ej: 5492614567890)
  whatsapp: "5492610000000",
  whatsappMsg: "Hola, quería hacer una consulta sobre sus servicios.",

  address: "Pedro B. Palacios 2586, Ciudad de Mendoza",
  surface: "260 m²",

  // Mapa: reemplazá por el embed real de tu Google Business Profile
  mapsEmbed:
    "https://www.google.com/maps?q=Pedro+B.+Palacios+2586,+Mendoza,+Argentina&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Pedro+B.+Palacios+2586+Mendoza",

  // URL pública (para SEO / Open Graph). Completar al desplegar.
  url: "https://www.costarellitele.com.ar",
};

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  site.whatsappMsg
)}`;

export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Quiénes somos", href: "/quienes-somos" },
  { label: "Servicios", href: "/servicios" },
  { label: "Quiénes nos eligen", href: "/quienes-nos-eligen" },
  { label: "Obras", href: "/nuestras-obras" },
  { label: "Contacto", href: "/contacto" },
];
