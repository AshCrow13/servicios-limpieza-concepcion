import type { ServiceCategory } from "../types";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "aseo",
    title: "1. Aseo de Propiedades",
    tagline: "Limpieza profunda y exhaustiva para hogares, mudanzas y empresas",
    description: "Servicio técnico realizado con maquinaria y productos especializados para retirar suciedad acumulada, grasa pesada, sarro y polvo fino de obra.",
    icon: "sparkles",
    items: [
      {
        id: "aseo-residencial",
        name: "Aseo residencial profundo",
        summary: "Limpieza minuciosa para casas y departamentos habitados o por habitar.",
        details: [
          "Desincrustado y desinfección profunda de baños y azulejos",
          "Desengrasado de cocina, campana, muebles y lavaplatos",
          "Limpieza de ventanales, marcos y rieles",
          "Aspirado, desmanchado y lavado de pisos"
        ]
      },
      {
        id: "aseo-arriendo",
        name: "Aseo pre y post arriendo",
        summary: "Preparación y entrega de inmuebles para cumplir con las exigencias de corredoras y recuperar garantías.",
        details: [
          "Limpieza exhaustiva orientada al estándar de recepción inmobiliaria",
          "Tratamiento de olores y desinfección completa",
          "Limpieza interior y exterior de clósets y gabinetes",
          "Retiro de residuos y polvo acumulado"
        ]
      },
      {
        id: "aseo-venta",
        name: "Aseo pre y post venta",
        summary: "Puesta a punto estética para maximizar el valor del inmueble antes de visitas o entrega definitiva.",
        details: [
          "Pulido de superficies y abrillantado de pisos",
          "Limpieza profunda de vidrieras para luminosidad óptima",
          "Presentación impecable para sesiones fotográficas y venta rápida"
        ]
      },
      {
        id: "aseo-oficinas",
        name: "Aseo de oficinas y corporativo",
        summary: "Atención programada o puntual para oficinas comerciales, consultas médicas y empresas.",
        details: [
          "Higienización de estaciones de trabajo, baños y áreas comunes",
          "Tratamiento de pisos de alto tráfico",
          "Facturación formal y calendarización según necesidades operativas"
        ]
      },
      {
        id: "aseo-comercial",
        name: "Locales comerciales y espacios comunes",
        summary: "Limpieza de locales a la calle, vitrinas, accesos y dependencias comerciales.",
        details: [
          "Limpieza de fachadas vidriadas y marquesinas",
          "Desinfección de bodegas y recintos de atención a público"
        ]
      }
    ]
  },
  {
    id: "mantencion",
    title: "2. Mantención y Reparación",
    tagline: "Terminaciones, refacciones y mejoras con personal calificado",
    description: "Solucionamos filtraciones, desgaste de materiales y requerimientos técnicos en tu inmueble, evitando el desgaste patrimonial.",
    icon: "wrench",
    secDisclaimer: true,
    items: [
      {
        id: "pintura",
        name: "Pintura interior y exterior",
        summary: "Renovación y protección de muros, cielos y fachadas.",
        details: [
          "Reparación previa de fisuras, orificios y empaste",
          "Tratamiento sellador antihongos para humedad penquista",
          "Aplicación de esmalte al agua, látex y óleo con acabados homogéneos"
        ]
      },
      {
        id: "pisos",
        name: "Pisos y revestimientos",
        summary: "Instalación, recambio y nivelación de pavimentos residenciales.",
        details: [
          "Instalación de piso flotante, vinílico SPC y fotolaminado",
          "Pegado y fraguado de cerámicas y porcelanatos",
          "Instalación y ajuste de guardapolvos y zócalos"
        ]
      },
      {
        id: "techumbre",
        name: "Techumbre y canaletas",
        summary: "Mantenimiento preventivo y correctivo contra lluvias y humedad.",
        details: [
          "Limpieza y despeje de canaletas y bajadas de agua",
          "Sellado de filtraciones, cambio de cumbreras y planchas dañadas",
          "Prevención de goteras antes del invierno"
        ]
      },
      {
        id: "reparaciones-generales",
        name: "Reparaciones generales y terminaciones",
        summary: "Pequeños arreglos que marcan la diferencia en el funcionamiento diario.",
        details: [
          "Cambio y ajuste de cerraduras, pomos y bisagras",
          "Sellado con silicona sanitaria en tinas, duchas y lavaplatos",
          "Reparación menor de tabiques de yeso-cartón (vulcanita) y fijaciones"
        ]
      },
      {
        id: "gasfiteria",
        name: "Gasfitería sanitaria y redes",
        summary: "Detección y reparación de filtraciones de agua, grifería y desagües.",
        details: [
          "Reparación de estanques WC y cambio de herrajes",
          "Recambio de llaves de paso, flexibles y monomandos",
          "Instalaciones y modificaciones de gas con técnicos certificados"
        ],
        secRequired: true
      },
      {
        id: "electricidad",
        name: "Electricidad y normalización",
        summary: "Mantención de circuitos eléctricos, tableros y puntos de luz.",
        details: [
          "Cambio de enchufes quemados, interruptores y automáticos",
          "Instalación de luminarias LED, focos y apliqués",
          "Revisión y normalización de tableros eléctricos residenciales"
        ],
        secRequired: true
      },
      {
        id: "remodelaciones-menores",
        name: "Remodelaciones menores y adaptaciones",
        summary: "Ampliaciones livianas, habilitación de bodegas y optimización de espacios.",
        details: [
          "Divisiones interiores en tabiquería liviana",
          "Retiro coordinado de escombros de obra menor"
        ]
      }
    ]
  }
];
