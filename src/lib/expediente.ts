import type { Documento, Evento, Hallazgo, Operacion } from "@/lib/types";
import { EVENTOS, HALLAZGOS, OPERACIONES } from "@/lib/fixtures/operaciones";
import {
  EVENTOS_HISTORICOS,
  HALLAZGOS_HISTORICOS,
  OPERACIONES_HISTORICAS,
} from "@/lib/fixtures/historicos";
import { DOCUMENTOS } from "@/lib/fixtures/documentos";

/**
 * Lookup unificado de operaciones (activas + históricas) para el expediente.
 * Cuando exista Postgres, esto se convierte en una consulta por id.
 */

export interface Expediente {
  operacion: Operacion;
  eventos: Evento[];
  hallazgos: Hallazgo[];
  documentos: Documento[];
}

export function getExpediente(id: string): Expediente | null {
  const operacion =
    OPERACIONES.find((o) => o.id === id) ??
    OPERACIONES_HISTORICAS.find((o) => o.id === id);
  if (!operacion) return null;

  const eventos = [...EVENTOS, ...EVENTOS_HISTORICOS]
    .filter((e) => e.operacionId === id)
    .sort((a, b) => a.ocurridoEn.localeCompare(b.ocurridoEn));

  return {
    operacion,
    eventos,
    hallazgos: [...HALLAZGOS, ...HALLAZGOS_HISTORICOS].filter(
      (h) => h.operacionId === id,
    ),
    documentos: DOCUMENTOS.filter((d) => d.operacionId === id),
  };
}
