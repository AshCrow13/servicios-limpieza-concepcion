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
    description: "Respetamos los días y horarios pactados de inicio y término para que puedas organizar tu mudanza, entrega o apertura sin atrasos."
  },
  {
    title: "Personal Calificado y Confiable",
    description: "Equipo responsable, puntual y cuidadoso con tu inmueble en cada etapa del trabajo."
  },
  {
    title: "Cuidado y Limpieza del Espacio",
    description: "Protegemos tus pisos, zócalos y mobiliario antes de iniciar cualquier arreglo. Al terminar el trabajo, entregamos el lugar ordenado y limpio."
  },
  {
    title: "Presupuestos Transparentes",
    description: "Sabrás exactamente qué incluye cada servicio desde el inicio. Facturación formal disponible para empresas, corredoras y particulares."
  }
];

export interface CoverageHighlight {
  commune: string;
  sectors: string;
  mode: "directa" | "evaluacion";
  statusLabel: string;
}

export const coverageHighlights: CoverageHighlight[] = [
  {
    commune: "Concepción",
    sectors: "Centro, Collao, Nonguén, Lorenzo Arenas, Lomas de San Sebastián, Lomas de Bellavista, Vilumanque",
    mode: "directa",
    statusLabel: "Cobertura directa"
  },
  {
    commune: "San Pedro de la Paz",
    sectors: "Andalué, Huertos Familiares, San Pedro del Valle, Costa Mar, Lomas Coloradas",
    mode: "directa",
    statusLabel: "Cobertura directa"
  },
  {
    commune: "Chiguayante",
    sectors: "Lonco, Villuco, Schaub, Manquimávida, Chiguayante Centro",
    mode: "directa",
    statusLabel: "Cobertura directa"
  },
  {
    commune: "Talcahuano",
    sectors: "Centro, Las Higueras, Brisas del Sol, Medio Camino, Denavi Sur",
    mode: "directa",
    statusLabel: "Cobertura directa"
  },
  {
    commune: "Hualpén",
    sectors: "Colón 9000, Parque Central, Lan, Peñuelas",
    mode: "directa",
    statusLabel: "Cobertura directa"
  },
  {
    commune: "Penco y Coronel",
    sectors: "Sectores urbanos principales (según volumen del trabajo)",
    mode: "evaluacion",
    statusLabel: "Previa evaluación"
  }
];
