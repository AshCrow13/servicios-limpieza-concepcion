import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_M2,
  MAX_M2,
  MIN_M2,
  buildQuoteMessage,
  buildWhatsAppUrl,
  calculateEstimate,
  formatCLP,
} from "../src/utils/cotizador.ts";

test("formatCLP formats zero and thousands with dots deterministically", () => {
  assert.equal(formatCLP(0), "$0");
  assert.equal(formatCLP(75000), "$75.000");
  assert.equal(formatCLP(1250000), "$1.250.000");
  assert.equal(formatCLP(-500), "$0");
});

test("calculateEstimate respects minPrice floor at 30 m²", () => {
  const est = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "entrega-arriendo",
    m2: MIN_M2,
  });

  // 30 * 1800 * 1.0 = 54.000 < minPrice (95.000) -> floor 95.000
  assert.equal(est.minCLP, 95000);
  assert.equal(est.maxCLP, 120000);
  assert.equal(est.m2Label, "30 m²");
  assert.equal(est.estimatedDuration, "3–4 horas aprox.");
});

test("calculateEstimate scales with m² and property multiplier (Casa > Departamento)", () => {
  const depto = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "pintura-terminaciones",
    m2: 100,
  });
  const casa = calculateEstimate({
    inmueble: "Casa",
    servicioId: "pintura-terminaciones",
    m2: 100,
  });

  assert.ok(casa.minCLP > depto.minCLP);
  assert.ok(casa.maxCLP > casa.minCLP);
  assert.equal(depto.minCLP, 320000);
  assert.equal(casa.minCLP, 370000);
});

test("calculateEstimate clamps out-of-range m² values and formats +300 m² at max", () => {
  const belowMin = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "aseo-profundo",
    m2: 5,
  });
  const atMin = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "aseo-profundo",
    m2: MIN_M2,
  });
  assert.deepEqual(belowMin, atMin);

  const aboveMax = calculateEstimate({
    inmueble: "Local Comercial",
    servicioId: "pintura-terminaciones",
    m2: 999,
  });
  const atMax = calculateEstimate({
    inmueble: "Local Comercial",
    servicioId: "pintura-terminaciones",
    m2: MAX_M2,
  });
  assert.deepEqual(aboveMax, atMax);
  assert.equal(atMax.m2Label, "+300 m²");
  assert.equal(atMax.estimatedDuration, "2–3 jornadas aprox.");
});

test("buildQuoteMessage includes all selected fields and formatted CLP range", () => {
  const estimate = calculateEstimate({
    inmueble: "Oficina",
    servicioId: "aseo-profundo",
    m2: 120,
  });
  const msg = buildQuoteMessage({
    inmueble: "Oficina",
    servicioLabel: "Aseo Profundo Integral",
    comuna: "San Pedro de la Paz",
    estimate,
  });

  assert.match(msg, /\*Oficina\*/);
  assert.match(msg, /\*120 m²\*/);
  assert.match(msg, /\*San Pedro de la Paz\*/);
  assert.match(msg, /\*Aseo Profundo Integral\*/);
  assert.match(msg, /\$185\.000 - \$230\.000 CLP/);
});

test("buildWhatsAppUrl cleans phone digits and encodes message text", () => {
  const url = buildWhatsAppUrl("+56 9 1234-5678", "Hola Concepción!");
  assert.equal(url, "https://wa.me/56912345678?text=Hola%20Concepci%C3%B3n!");
});

test("calculateEstimate falls back to DEFAULT_M2 when m2 is NaN or Infinity", () => {
  const defaultEst = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "entrega-arriendo",
    m2: DEFAULT_M2,
  });

  const nanEst = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "entrega-arriendo",
    m2: Number.NaN,
  });
  assert.deepEqual(nanEst, defaultEst);

  const infEst = calculateEstimate({
    inmueble: "Departamento",
    servicioId: "entrega-arriendo",
    m2: Number.POSITIVE_INFINITY,
  });
  assert.deepEqual(infEst, defaultEst);
});

test("calculateEstimate falls back to default service when servicioId is invalid", () => {
  const defaultServiceEst = calculateEstimate({
    inmueble: "Casa",
    servicioId: "entrega-arriendo",
    m2: 80,
  });

  const invalidServiceEst = calculateEstimate({
    inmueble: "Casa",
    servicioId: /** @type {any} */ ("servicio-inexistente"),
    m2: 80,
  });

  assert.deepEqual(invalidServiceEst, defaultServiceEst);
});
