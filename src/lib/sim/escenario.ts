import type { Accion, Evento, Hallazgo, Operacion } from "@/lib/types";
import { ACCIONES, EVENTOS, HALLAZGOS, OPERACIONES } from "@/lib/fixtures/operaciones";

/**
 * Escenario "café a Hamburgo con bloqueo EUDR".
 *
 * El snapshot es el estado de la sala ANTES de la cascada; el guion es la
 * secuencia temporizada que el stream SSE reemite. Es la semilla del modo
 * ensayo del spec (§10): cuando exista el backend real, el guion saldrá de
 * la tabla `corrida` en vez de estar escrito aquí.
 */

export interface Snapshot {
  operaciones: Operacion[];
  eventos: Evento[];
  hallazgos: Hallazgo[];
  acciones: Accion[];
}

/** Mensajes que viajan por el stream — el contrato con el backend real. */
export type SalaMsg =
  | { type: "evento"; data: Evento }
  | { type: "hallazgo"; data: Hallazgo }
  | { type: "accion"; data: Accion }
  | { type: "operacion"; data: Partial<Operacion> & { id: string } };

/** IDs de la cascada de EXP-2291 (se reemiten en vivo, no van en el snapshot). */
const CASCADA_EVENTOS = new Set([
  "ev-07", "ev-08", "ev-09", "ev-10", "ev-11",
  "ev-12", "ev-13", "ev-14", "ev-15", "ev-16",
]);
const CASCADA_HALLAZGOS = new Set(["hal-2291-peso", "hal-2291-eudr"]);
const CASCADA_ACCIONES = new Set(["acc-2291-booking"]);

/** Estado completo: la sala con la cascada ya ocurrida. Es el estado por
 * defecto de la app — la reproducción en vivo parte del snapshot. */
export function getEstadoCompleto(): Snapshot {
  return {
    operaciones: [...OPERACIONES],
    eventos: [...EVENTOS],
    hallazgos: [...HALLAZGOS],
    acciones: [...ACCIONES],
  };
}

export function getSnapshot(): Snapshot {
  return {
    operaciones: OPERACIONES.map((o) =>
      o.id === "EXP-2291" ? { ...o, semaforo: "ok" as const } : o,
    ),
    eventos: EVENTOS.filter((e) => !CASCADA_EVENTOS.has(e.id)),
    hallazgos: HALLAZGOS.filter((h) => !CASCADA_HALLAZGOS.has(h.id)),
    acciones: ACCIONES.filter((a) => !CASCADA_ACCIONES.has(a.id)),
  };
}

const ev = (id: string): Evento => EVENTOS.find((e) => e.id === id)!;
const hal = (id: string): Hallazgo => HALLAZGOS.find((h) => h.id === id)!;
const acc = (id: string): Accion => ACCIONES.find((a) => a.id === id)!;

/** El guion: pausas en ms y los mensajes que se emiten tras cada pausa. */
export const GUION: { delay: number; msgs: SalaMsg[] }[] = [
  { delay: 900, msgs: [{ type: "evento", data: ev("ev-07") }] },
  { delay: 1300, msgs: [{ type: "evento", data: ev("ev-08") }] },
  { delay: 1100, msgs: [{ type: "evento", data: ev("ev-09") }] },
  {
    delay: 1500,
    msgs: [
      { type: "evento", data: ev("ev-10") },
      { type: "hallazgo", data: hal("hal-2291-peso") },
      { type: "operacion", data: { id: "EXP-2291", semaforo: "atencion" } },
    ],
  },
  { delay: 1600, msgs: [{ type: "evento", data: ev("ev-11") }] },
  { delay: 1300, msgs: [{ type: "evento", data: ev("ev-12") }] },
  {
    delay: 1600,
    msgs: [
      { type: "evento", data: ev("ev-13") },
      { type: "hallazgo", data: hal("hal-2291-eudr") },
      { type: "operacion", data: { id: "EXP-2291", semaforo: "bloqueada" } },
    ],
  },
  { delay: 1100, msgs: [{ type: "evento", data: ev("ev-14") }] },
  { delay: 1900, msgs: [{ type: "evento", data: ev("ev-15") }] },
  {
    delay: 1200,
    msgs: [
      { type: "evento", data: ev("ev-16") },
      { type: "accion", data: acc("acc-2291-booking") },
    ],
  },
];
