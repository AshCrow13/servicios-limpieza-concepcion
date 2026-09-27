import type { ProcessStep, TrustPillar } from "../types";

export const processSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Contacto inicial",
    description: "Escríbenos por WhatsApp o llámanos indicando el tipo de servicio, la comuna de tu propiedad y la fecha en que lo necesitas."
  },
  {
    stepNumber: 2,
    title: "Evaluación rápida",
    description: "Para trabajos estándar evaluamos mediante fotos o video. Si el proyecto lo requiere, coordinamos una visita técnica en terreno."
  },
  {
    stepNumber: 3,
    title: "Cotización clara",
    description: "Recibes un presupuesto transparente y detallado, sin cargos sorpresa ni letra chica, especificando mano de obra y plazos."
  },
  {
    stepNumber: 4,
    title: "Trabajo garantizado",
    description: "Ejecutamos el servicio en los tiempos acordados, cuidamos tu propiedad, dejamos todo limpio y revisamos la entrega contigo."
  }
];

export const trustPillars: TrustPillar[] = [
  {
    title: "Puntualidad y Compromiso",
    description: "Respetamos los días y horarios pactados de inicio y término para que puedas organizar tu mudanza, entrega o apertura sin atrasos.",
    icon: "clock"
  },
  {
    title: "Personal Calificado y Seguro",
    description: "Equipo de confianza, responsable y cuidadoso. Las faenas de gasfitería y electricidad que lo exigen cuentan con técnicos certificados SEC.",
    icon: "shield"
  },
  {
    title: "Cuidado y Limpieza del Espacio",
    description: "Protegemos tus pisos, zócalos y mobiliario antes de iniciar cualquier arreglo. Al terminar la faena, entregamos el lugar ordenado y limpio.",
    icon: "sparkles"
  },
  {
    title: "Presupuestos Transparentes",
    description: "Sabrás exactamente qué incluye cada servicio desde el inicio. Facturación formal disponible para empresas, corredoras y particulares.",
    icon: "file-check"
  }
];

export const coverageHighlights = [
  {
    commune: "Concepción",
    sectors: "Centro, Collao, Nonguén, Lorenzo Arenas, Lomas de San Sebastián, Lomas de Bellavista, Vilumanque"
  },
  {
    commune: "San Pedro de la Paz",
    sectors: "Andalué, Huertos Familiares, San Pedro del Valle, Costa Mar, Lomas Coloradas"
  },
  {
    commune: "Chiguayante",
    sectors: "Lonco, Villuco, Schaub, Manquimávida, Chiguayante Centro"
  },
  {
    commune: "Talcahuano",
    sectors: "Centro, Las Higueras, Brisas del Sol, Medio Camino, Denavi Sur"
  },
  {
    commune: "Hualpén",
    sectors: "Colón 9000, Parque Central, Lan, Peñuelas"
  },
  {
    commune: "Penco y Coronel",
    sectors: "Sectores urbanos principales (consultar disponibilidad según volumen del trabajo)"
  }
];
