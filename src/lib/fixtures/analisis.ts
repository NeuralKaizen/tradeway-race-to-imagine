/**
 * Datos del panorama de Análisis. Coherentes con la historia de la empresa:
 * 214 embarques en 18 meses, el patrón EUDR sembrado y la correlación
 * inconsistencias ↔ aforo físico. Cuando exista el backend, el Analista
 * producirá exactamente estas estructuras midiendo la base.
 */

export interface Kpi {
  id: string;
  etiqueta: string;
  valor: string;
  detalle: string;
  tendencia: "buena" | "mala" | "neutra";
}

export const KPIS: Kpi[] = [
  {
    id: "otd",
    etiqueta: "Embarques a tiempo",
    valor: "82%",
    detalle: "últimos 90 días · meta 95%",
    tendencia: "mala",
  },
  {
    id: "riesgo",
    etiqueta: "Valor en riesgo hoy",
    valor: "USD 138k",
    detalle: "2 embarques con bloqueos abiertos",
    tendencia: "mala",
  },
  {
    id: "demora",
    etiqueta: "Demora promedio",
    valor: "2,1 días",
    detalle: "por embarque demorado · 18 meses",
    tendencia: "neutra",
  },
  {
    id: "ciclo",
    etiqueta: "Ciclo puerta a puerto",
    valor: "11,4 días",
    detalle: "creación → zarpe · mediana",
    tendencia: "buena",
  },
];

export interface EtapaDuracion {
  etapa: string;
  dias: number;
  benchmark: number; // lo esperable para una exportadora similar
}

export const DURACION_ETAPAS: EtapaDuracion[] = [
  { etapa: "Alistamiento documental", dias: 4.6, benchmark: 3.0 },
  { etapa: "Vistos buenos y normativa", dias: 3.8, benchmark: 2.2 },
  { etapa: "Aduana (SAE → autorizada)", dias: 1.9, benchmark: 1.5 },
  { etapa: "Espera de zarpe", dias: 1.1, benchmark: 1.0 },
];

export interface FaseConteo {
  fase: string;
  cantidad: number;
  color: string;
}

export const POR_FASE: FaseConteo[] = [
  { fase: "Alistamiento", cantidad: 2, color: "#3b82f6" },
  { fase: "En aduana", cantidad: 1, color: "#f97316" },
  { fase: "En tránsito", cantidad: 2, color: "#22c55e" },
  { fase: "En destino", cantidad: 1, color: "#0ea5e9" },
];

export interface CuelloBotella {
  id: string;
  titulo: string;
  hallazgo: string;
  evidencia: string[];
  impacto: string;
  recomendacion: string;
  ahorroEstimado: string;
}

export const CUELLOS: CuelloBotella[] = [
  {
    id: "eudr-poligono",
    titulo: "El polígono EUDR se pide demasiado tarde",
    hallazgo:
      "En los 4 embarques a la UE frenados por EUDR, la geolocalización de la finca se solicitó con menos de 5 días de anticipación al zarpe. El promedio general de la empresa es T-4; los embarques sin bloqueo lo pidieron en T-12 o antes.",
    evidencia: ["EXP-2244", "EXP-2261", "EXP-2277", "EXP-2291"],
    impacto: "61% de los días de demora hacia la UE en los últimos 6 meses",
    recomendacion:
      "Solicitar el polígono a la finca al crear la operación (T-15) cuando el destino sea UE.",
    ahorroEstimado: "2,8 días por embarque · ~USD 11.400/año",
  },
  {
    id: "aforo-inconsistencias",
    titulo: "Las inconsistencias documentales disparan el aforo físico",
    hallazgo:
      "Los embarques que llegaron a la SAE con al menos una inconsistencia documental tuvieron aforo físico en el 31% de los casos, contra el 9% de los que llegaron limpios. El aforo físico agrega 1–2 días en puerto.",
    evidencia: ["38 embarques con inconsistencias", "176 sin inconsistencias"],
    impacto: "~14 días-puerto adicionales en 18 meses",
    recomendacion:
      "Bloquear la presentación de la SAE mientras exista una inconsistencia abierta (hoy es solo una advertencia).",
    ahorroEstimado: "1,4 días por embarque afectado",
  },
];
