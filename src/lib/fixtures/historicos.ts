import type { Evento, Hallazgo, Operacion } from "@/lib/types";

/**
 * Operaciones históricas cerradas. Las tres son los casos EUDR que cita la
 * Memoria: en todas, el polígono de la finca se pidió tarde (T-4 o menos)
 * y el embarque zarpó con demora. El patrón NO está escrito en ningún
 * campo — emerge de las fechas, que es el principio del spec (§11).
 */

export const OPERACIONES_HISTORICAS: Operacion[] = [
  {
    id: "EXP-2244",
    producto: "cafe",
    descripcionCarga: "Café verde · 19.800 kg",
    partidaArancelaria: "0901.11",
    incoterm: "FOB",
    puertoOrigen: "Cartagena",
    destinoCiudad: "Róterdam",
    destinoPais: "NL",
    compradorId: "bloemenhuis",
    navieraId: "msc",
    estado: "cerrada",
    subEstadoAduana: null,
    fechaZarpe: "2026-02-21",
    fechaLlegadaEstimada: "2026-03-11",
    valorFobUsd: 104000,
    creadaEn: "2026-02-02T09:00:00-05:00",
    semaforo: "ok",
  },
  {
    id: "EXP-2261",
    producto: "cafe",
    descripcionCarga: "Café verde · 18.000 kg",
    partidaArancelaria: "0901.11",
    incoterm: "FOB",
    puertoOrigen: "Cartagena",
    destinoCiudad: "Hamburgo",
    destinoPais: "DE",
    compradorId: "hamburg-coffee",
    navieraId: "hapag",
    estado: "cerrada",
    subEstadoAduana: null,
    fechaZarpe: "2026-04-18",
    fechaLlegadaEstimada: "2026-05-06",
    valorFobUsd: 94500,
    creadaEn: "2026-03-30T10:15:00-05:00",
    semaforo: "ok",
  },
  {
    id: "EXP-2277",
    producto: "flores",
    descripcionCarga: "Rosas frescas · 10 pallets",
    partidaArancelaria: "0603.11",
    incoterm: "CIF",
    puertoOrigen: "Bogotá (aéreo)",
    destinoCiudad: "Ámsterdam",
    destinoPais: "NL",
    compradorId: "bloemenhuis",
    navieraId: null,
    estado: "cerrada",
    subEstadoAduana: null,
    fechaZarpe: "2026-06-12",
    fechaLlegadaEstimada: "2026-06-13",
    valorFobUsd: 47800,
    creadaEn: "2026-05-28T08:40:00-05:00",
    semaforo: "ok",
  },
];

export const HALLAZGOS_HISTORICOS: Hallazgo[] = [
  {
    id: "hal-2244-eudr",
    operacionId: "EXP-2244",
    agente: "normativa",
    severidad: "critica",
    estado: "resuelto",
    titulo: "Falta la geolocalización de la finca (EUDR)",
    detalle:
      "El polígono de Finca El Vergel se solicitó el 17 de febrero, a 4 días del zarpe planeado. La finca respondió 6 días después: el embarque zarpó con 3 días de demora.",
    casosRelacionados: [],
    bloqueante: true,
    creadoEn: "2026-02-17T11:20:00-05:00",
    resueltoEn: "2026-02-23T09:00:00-05:00",
  },
  {
    id: "hal-2261-eudr",
    operacionId: "EXP-2261",
    agente: "normativa",
    severidad: "critica",
    estado: "resuelto",
    titulo: "Falta la geolocalización de la finca (EUDR)",
    detalle:
      "El polígono de Finca La Esmeralda se pidió en T-3. Se resolvió en 5 días; el booking se rodó una semana.",
    casosRelacionados: ["EXP-2244"],
    bloqueante: true,
    creadoEn: "2026-04-08T15:00:00-05:00",
    resueltoEn: "2026-04-13T10:30:00-05:00",
  },
  {
    id: "hal-2277-eudr",
    operacionId: "EXP-2277",
    agente: "normativa",
    severidad: "critica",
    estado: "resuelto",
    titulo: "Falta la geolocalización de la finca (EUDR)",
    detalle:
      "Tercer caso del mismo patrón: solicitud del polígono en T-4, respuesta de la finca en 4 días, cut-off aéreo perdido y despacho al vuelo siguiente.",
    casosRelacionados: ["EXP-2244", "EXP-2261"],
    bloqueante: true,
    creadoEn: "2026-06-08T09:45:00-05:00",
    resueltoEn: "2026-06-12T08:00:00-05:00",
  },
];

const ev = (
  id: string,
  operacionId: string,
  actor: Evento["actor"],
  descripcion: string,
  ocurridoEn: string,
  extra?: Partial<Evento>,
): Evento => ({
  id,
  operacionId,
  actor,
  tipo: "hito",
  descripcion,
  terminal: null,
  traza: null,
  resultado: null,
  documentoId: null,
  hallazgoId: null,
  payload: null,
  ocurridoEn,
  ...extra,
});

const carolina = { tipo: "persona", id: "carolina", nombre: "Carolina Ruiz" } as const;
const normativa = { tipo: "agente", id: "normativa", nombre: "Normativa" } as const;
const logistica = { tipo: "agente", id: "logistica", nombre: "Logística" } as const;

export const EVENTOS_HISTORICOS: Evento[] = [
  // EXP-2244 · Róterdam · el primer caso EUDR
  ev("h44-1", "EXP-2244", carolina, "Creó la operación · café verde 19.800 kg · FOB Cartagena → Róterdam", "2026-02-02T09:00:00-05:00"),
  ev("h44-2", "EXP-2244", normativa, "Abrió el checklist de la UE · detectó que EUDR aplica a este embarque", "2026-02-02T11:30:00-05:00"),
  ev("h44-3", "EXP-2244", carolina, "Solicitó el polígono georreferenciado a Finca El Vergel", "2026-02-17T11:20:00-05:00", { hallazgoId: "hal-2244-eudr" }),
  ev("h44-4", "EXP-2244", { tipo: "externo", id: "finca-el-vergel", nombre: "Finca El Vergel" }, "Envió el polígono georreferenciado del predio", "2026-02-23T09:00:00-05:00"),
  ev("h44-5", "EXP-2244", logistica, "Reprogramó el zarpe del 18 al 21 de febrero por el bloqueo EUDR", "2026-02-18T16:00:00-05:00"),
  ev("h44-6", "EXP-2244", { tipo: "externo", id: "msc", nombre: "MSC" }, "Zarpe confirmado · MSC Leticia · 3 días después de lo planeado", "2026-02-21T06:00:00-05:00"),
  ev("h44-7", "EXP-2244", { tipo: "externo", id: "bloemenhuis", nombre: "Bloemenhuis BV" }, "Confirmó recepción de la carga en Róterdam", "2026-03-11T10:00:00-05:00"),

  // EXP-2261 · Hamburgo · segundo caso
  ev("h61-1", "EXP-2261", carolina, "Creó la operación · café verde 18.000 kg · FOB Cartagena → Hamburgo", "2026-03-30T10:15:00-05:00"),
  ev("h61-2", "EXP-2261", normativa, "Abrió el checklist de la UE · EUDR aplica", "2026-03-30T12:00:00-05:00"),
  ev("h61-3", "EXP-2261", carolina, "Solicitó el polígono a Finca La Esmeralda · a 3 días del zarpe", "2026-04-08T15:00:00-05:00", { hallazgoId: "hal-2261-eudr" }),
  ev("h61-4", "EXP-2261", logistica, "Rodó el booking una semana: no se llegaba al cut-off con el bloqueo abierto", "2026-04-09T09:30:00-05:00"),
  ev("h61-5", "EXP-2261", { tipo: "externo", id: "finca-la-esmeralda", nombre: "Finca La Esmeralda" }, "Envió el polígono del predio", "2026-04-13T10:30:00-05:00"),
  ev("h61-6", "EXP-2261", { tipo: "externo", id: "hapag", nombre: "Hapag-Lloyd" }, "Zarpe · 7 días después del plan original", "2026-04-18T05:30:00-05:00"),

  // EXP-2277 · Ámsterdam · tercer caso
  ev("h77-1", "EXP-2277", carolina, "Creó la operación · rosas frescas 10 pallets · CIF Bogotá → Ámsterdam", "2026-05-28T08:40:00-05:00"),
  ev("h77-2", "EXP-2277", normativa, "Checklist UE abierto · EUDR aplica también a flores desde 2025", "2026-05-28T10:00:00-05:00"),
  ev("h77-3", "EXP-2277", carolina, "Solicitó el polígono a Finca La Esmeralda · T-4", "2026-06-08T09:45:00-05:00", { hallazgoId: "hal-2277-eudr" }),
  ev("h77-4", "EXP-2277", { tipo: "externo", id: "finca-la-esmeralda", nombre: "Finca La Esmeralda" }, "Envió el polígono · 4 días después", "2026-06-12T08:00:00-05:00"),
  ev("h77-5", "EXP-2277", logistica, "Cut-off aéreo perdido · carga despachada en el vuelo del día siguiente", "2026-06-11T22:00:00-05:00"),
  ev("h77-6", "EXP-2277", { tipo: "externo", id: "bloemenhuis", nombre: "Bloemenhuis BV" }, "Carga recibida en Ámsterdam · 1 día de demora", "2026-06-13T14:00:00-05:00"),
];
