import type { SiteConfig } from "../types";

export const siteConfig: SiteConfig = {
  name: "Servicios de Aseo y Mantención",
  description:
    "Solucionamos la limpieza profunda, mejoras y reparaciones que necesitas para habitar, entregar, vender o arrendar tu propiedad en óptimas condiciones.",
  city: "Concepción",
  region: "Región del Biobío",
  country: "CL",
  isDemo: true,
  demoNotice:
    "Proyecto conceptual de portafolio — datos de contacto, estimaciones e imágenes son referenciales.",
  coverageAreas: [
    "Concepción",
    "San Pedro de la Paz",
    "Chiguayante",
    "Talcahuano",
    "Hualpén",
    "Coronel",
    "Penco",
  ],
  contact: {
    whatsapp: "56912345678",
    whatsappDisplay: "+56 9 1234 5678",
    phone: "+56912345678",
    phoneDisplay: "+56 9 1234 5678",
    email: "contacto@aseoymantencion.cl",
    hours: "Lunes a Sábado: 08:30 - 19:00 hrs",
    openingHoursSchema: "Mo-Sa 08:30-19:00",
  },
  cta: {
    whatsappDefaultMessage:
      "Hola, me gustaría cotizar un servicio de aseo y mantención para mi propiedad en Concepción.",
  },
  social: {
    instagram: "https://instagram.com/aseoymantencion.biobio",
    facebook: "https://facebook.com/aseoymantencionconcepcion",
    instagramHandle: "@aseoymantencion.biobio",
    facebookPage: "Aseo & Mantención Concepción",
  },
};
