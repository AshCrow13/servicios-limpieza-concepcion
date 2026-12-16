export const MIN_M2 = 30;
export const MAX_M2 = 300;
export const DEFAULT_M2 = 75;
export const STEP_M2 = 5;

export type InmuebleType =
  | "Departamento"
  | "Casa"
  | "Oficina"
  | "Local Comercial";

export type ServicioId =
  | "entrega-arriendo"
  | "aseo-profundo"
  | "pintura-terminaciones"
  | "gasfiteria-electricidad";

export interface InmuebleOption {
  value: InmuebleType;
  label: string;
}

export interface ServicioOption {
  id: ServicioId;
  value: string;
  label: string;
  badge?: string;
  baseRatePerM2: number;
  minPrice: number;
  hoursPer50M2: number;
}

export interface CotizadorInput {
  inmueble: InmuebleType;
  servicioId: ServicioId;
  m2: number;
}

export interface CotizadorEstimate {
  minCLP: number;
  maxCLP: number;
  estimatedDuration: string;
  m2Label: string;
}

export interface QuoteMessageInput {
  inmueble: InmuebleType;
  servicioLabel: string;
  comuna: string;
  estimate: CotizadorEstimate;
}

export const INMUEBLES: readonly InmuebleOption[] = [
  { value: "Departamento", label: "Departamento" },
  { value: "Casa", label: "Casa" },
  { value: "Oficina", label: "Oficina" },
  { value: "Local Comercial", label: "Local" },
] as const;

export const SERVICIOS: readonly ServicioOption[] = [
  {
    id: "entrega-arriendo",
    value: "Pack Entrega de Arriendo",
    label: "Entrega de Arriendo",
    badge: "Frecuente",
    baseRatePerM2: 1800,
    minPrice: 95000,
    hoursPer50M2: 4,
  },
  {
    id: "aseo-profundo",
    value: "Aseo Profundo Integral",
    label: "Aseo Profundo",
    baseRatePerM2: 1400,
    minPrice: 75000,
    hoursPer50M2: 3.5,
  },
  {
    id: "pintura-terminaciones",
    value: "Pintura y Reparación de Muros",
    label: "Pintura & Terminaciones",
    baseRatePerM2: 3200,
    minPrice: 140000,
    hoursPer50M2: 8,
  },
  {
    id: "gasfiteria-electricidad",
    value: "Mantención y Reparaciones Generales",
    label: "Gasfitería / Electricidad",
    baseRatePerM2: 1600,
    minPrice: 65000,
    hoursPer50M2: 3,
  },
] as const;

const PROPERTY_MULTIPLIERS: Record<InmuebleType, number> = {
  Departamento: 1.0,
  Casa: 1.15,
  Oficina: 1.1,
  "Local Comercial": 1.2,
};

function roundToNearest5000(value: number): number {
  return Math.round(value / 5000) * 5000;
}

function clampM2(m2: number): number {
  if (!Number.isFinite(m2)) return DEFAULT_M2;
  return Math.min(MAX_M2, Math.max(MIN_M2, Math.round(m2)));
}

function formatDuration(hours: number): string {
  if (hours <= 4.5) return "3–4 horas aprox.";
  if (hours <= 8) return "1 jornada aprox.";
  if (hours <= 16) return "1–2 jornadas aprox.";
  return "2–3 jornadas aprox.";
}

/**
 * Formats an integer CLP amount with dot thousand separators (e.g. "$125.000")
 * deterministically without depending on host OS ICU locale settings.
 */
export function formatCLP(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `$${formatted}`;
}

/**
 * Computes a referential CLP price range and estimated duration for a property quote.
 */
export function calculateEstimate(input: CotizadorInput): CotizadorEstimate {
  const clampedM2 = clampM2(input.m2);
  const service =
    SERVICIOS.find((item) => item.id === input.servicioId) ?? SERVICIOS[0];
  const multiplier = PROPERTY_MULTIPLIERS[input.inmueble] ?? 1.0;

  const rawPrice = Math.max(
    service.minPrice,
    clampedM2 * service.baseRatePerM2 * multiplier,
  );
  const minCLP = roundToNearest5000(rawPrice);
  const maxCLP = roundToNearest5000(minCLP * 1.25);

  const estimatedHours = (clampedM2 / 50) * service.hoursPer50M2 * multiplier;
  const m2Label = clampedM2 >= MAX_M2 ? `+${MAX_M2} m²` : `${clampedM2} m²`;

  return {
    minCLP,
    maxCLP,
    estimatedDuration: formatDuration(estimatedHours),
    m2Label,
  };
}

/**
 * Builds a structured quote summary message ready to copy or open in WhatsApp.
 */
export function buildQuoteMessage(input: QuoteMessageInput): string {
  const rangeText = `${formatCLP(input.estimate.minCLP)} - ${formatCLP(input.estimate.maxCLP)} CLP`;

  return (
    `Hola! Me gustaría cotizar para un/a *${input.inmueble}* de aprox. *${input.estimate.m2Label}* en *${input.comuna}*.\n\n` +
    `Servicio de interés: *${input.servicioLabel}*.\n` +
    `Estimación referencial: ${rangeText} (${input.estimate.estimatedDuration}).\n\n` +
    `¿Tienen disponibilidad para coordinar visita técnica o presupuesto?`
  );
}

/**
 * Builds a properly encoded WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
