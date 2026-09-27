import type { SolutionPack } from "../types";

export const solutionPacks: SolutionPack[] = [
  {
    id: "arriendo",
    badge: "Más Solicitado",
    title: "Pack Entrega de Arriendo",
    targetAudience: "Para arrendatarios e intermediarios inmobiliarios",
    description: "Diseñado para entregar la propiedad en el estándar exigido por las corredoras y asegurar la devolución oportuna de tu garantía de arriendo.",
    highlights: [
      "Aseo profundo de baños con desincrustado de sarro",
      "Desengrasado completo de cocina y campana",
      "Tapado de orificios de cuadros y retoque de pintura en muros",
      "Sellado nuevo con silicona sanitaria en tina y lavaplatos",
      "Revisión y ajuste de cerraduras y griferías"
    ],
    ctaLabel: "Cotizar pack arriendo",
    wspPreloadedMessage: "Hola, me gustaría cotizar el Pack Entrega de Arriendo para un departamento/casa en Concepción."
  },
  {
    id: "venta",
    badge: "Comercial",
    title: "Pack Propiedad para Venta",
    targetAudience: "Para propietarios y corredores de propiedades",
    description: "Mejora sustancialmente la primera impresión visual de tu propiedad para agilizar la venta y defender el mejor precio de mercado.",
    highlights: [
      "Pintura general uniforme en muros interiores y cielos",
      "Limpieza integral y desmanchado de pisos",
      "Limpieza profunda de ventanales para máxima luminosidad",
      "Reparación de detalles estéticos visibles y rodapiés",
      "Propiedad lista para sesión de fotos o visitas de compradores"
    ],
    ctaLabel: "Preparar propiedad para venta",
    wspPreloadedMessage: "Hola, necesito preparar una propiedad para la venta en el Gran Concepción. Me gustaría cotizar este pack."
  },
  {
    id: "hogar",
    badge: "Residencial",
    title: "Renovación Integral del Hogar",
    targetAudience: "Para familias y propietarios particulares",
    description: "Actualiza los espacios que más utilizas y repara daños acumulados con un solo equipo de confianza, sin coordinar múltiples maestros.",
    highlights: [
      "Recambio de pisos desgastados por piso flotante o vinílico SPC",
      "Pintura de habitaciones, living y áreas sociales",
      "Mantención preventiva de techumbre y canaletas para invierno",
      "Solución a filtraciones de gasfitería y enchufes defectuosos",
      "Garantía de acabados limpios y prolijos"
    ],
    ctaLabel: "Coordinar renovación de hogar",
    wspPreloadedMessage: "Hola, me interesa realizar reparaciones y pintura en mi hogar en Concepción. ¿Cómo podemos coordinar una evaluación?"
  },
  {
    id: "empresas",
    badge: "Empresas",
    title: "Mantención para Oficinas y Locales",
    targetAudience: "Para empresas, consultas médicas y locales comerciales",
    description: "Mantén tus instalaciones en óptimas condiciones de atención sin distraer a tu equipo de trabajo. Facturación formal y cumplimiento estricto.",
    highlights: [
      "Aseo programado o de choque para recintos comerciales",
      "Pintura corporativa y retoques fuera del horario de atención",
      "Normalización eléctrica y mantención sanitaria de baños",
      "Planes periódicos o servicio bajo demanda con factura",
      "Personal con elementos de protección y protocolos de seguridad"
    ],
    ctaLabel: "Solicitar cotización comercial",
    wspPreloadedMessage: "Hola, represento a una empresa/local comercial en Concepción y busco cotizar servicios de mantención o aseo corporativo."
  }
];
