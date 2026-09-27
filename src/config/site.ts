import type { SiteConfig } from "../types";

export const siteConfig: SiteConfig = {
  name: "Servicios de Aseo y Mantención",
  tagline: "Aseo, mantención y reparación de propiedades en Concepción y alrededores",
  description: "Solucionamos la limpieza profunda, mejoras y reparaciones que necesitas para habitar, entregar, vender o arrendar tu propiedad en óptimas condiciones.",
  city: "Concepción",
  region: "Región del Biobío",
  country: "Chile",
  coverageAreas: [
    "Concepción",
    "San Pedro de la Paz",
    "Chiguayante",
    "Talcahuano",
    "Hualpén",
    "Coronel",
    "Penco"
  ],
  contact: {
    whatsapp: "56912345678", // Formato internacional sin símbolos para enlaces wa.me
    whatsappDisplay: "+56 9 1234 5678",
    phone: "+56912345678",
    phoneDisplay: "+56 9 1234 5678",
    email: "contacto@aseoymantencion.cl",
    address: "Concepción, Región del Biobío, Chile",
    hours: "Lunes a Sábado: 08:30 - 19:00 hrs"
  },
  cta: {
    whatsappDefaultMessage: "Hola, me gustaría cotizar un servicio de aseo y mantención para mi propiedad en Concepción.",
    whatsappRentalMessage: "Hola, necesito cotizar el pack de entrega/recepción de arriendo en Concepción.",
    whatsappSaleMessage: "Hola, me interesa preparar una propiedad para la venta en Concepción.",
    whatsappBusinessMessage: "Hola, me gustaría cotizar servicios de aseo/mantención para una oficina o local comercial."
  },
  social: {
    instagram: "",
    facebook: ""
  }
};

/**
 * Mención obligatoria según regulación chilena (SEC) para gasfitería y electricidad.
 */
export const secLegalNotice = "Los trabajos que requieren certificación son realizados por profesionales acreditados con licencia vigente ante la SEC.";
