"use client";

import Link from "next/link";
import type { Operacion } from "@/lib/types";
import { CONTRAPARTES } from "@/lib/fixtures/organizacion";

/**
 * Brief flotante de la operación seleccionada: la ficha mínima para no
 * perder de vista qué embarque estás mirando. Vive en el lienzo como las
 * demás tarjetas de vidrio.
 */

const ESTADO_LABEL: Record<Operacion["estado"], string> = {
  creada: "creada",
  alistamiento: "alistamiento",
  en_aduana: "en aduana",
  embarcada: "embarcada",
  en_transito: "en tránsito",
  en_destino: "en destino",
  cerrada: "cerrada",
};

const SEMAFORO_CHIP: Record<Operacion["semaforo"], string> = {
  ok: "bg-emerald-100/90 text-emerald-700",
  atencion: "bg-amber-100/90 text-amber-700",
  bloqueada: "bg-red-100/90 text-red-700",
};

export function OperacionBrief({
  operacion,
  hallazgosAbiertos,
}: {
  operacion: Operacion;
  hallazgosAbiertos: number;
}) {
  const comprador =
    CONTRAPARTES.find((c) => c.id === operacion.compradorId)?.nombre ?? "—";

  let zarpe = "—";
  let cuenta: string | null = null;
  if (operacion.fechaZarpe) {
    const f = new Date(`${operacion.fechaZarpe}T12:00:00`);
    zarpe = f.toLocaleDateString("es-CO", { day: "numeric", month: "short" });
    const dias = Math.ceil((f.getTime() - Date.now()) / 86_400_000);
    if (dias > 0) cuenta = `en ${dias} día${dias === 1 ? "" : "s"}`;
    else if (dias === 0) cuenta = "hoy";
  }

  const SEMAFORO_DOT: Record<Operacion["semaforo"], string> = {
    ok: "#22c55e",
    atencion: "#eab308",
    bloqueada: "#ef4444",
  };

  return (
    <div className="glass glass-sheen relative shrink-0 overflow-hidden rounded-2xl">
      {/* cabecera que identifica al panel, como Terminal y Pendientes */}
      <div className="flex items-center gap-2 border-b border-black/5 px-4 py-2.5">
        <span
          className="size-2 rounded-full"
          style={{
            background: SEMAFORO_DOT[operacion.semaforo],
            boxShadow: `0 0 8px ${SEMAFORO_DOT[operacion.semaforo]}77`,
          }}
        />
        <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink">
          Embarque en foco
        </span>
        {hallazgosAbiertos > 0 && (
          <span className="ml-auto rounded-full bg-red-100/90 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
            {hallazgosAbiertos}
          </span>
        )}
      </div>

      <div className="px-4.5 pb-4 pt-3">
      <div className="flex items-center gap-2">
        <h2 className="text-[15px] font-bold text-ink">{operacion.id}</h2>
        <span
          className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${SEMAFORO_CHIP[operacion.semaforo]}`}
        >
          {ESTADO_LABEL[operacion.estado]}
        </span>
      </div>

      <p className="mt-1 text-[12px] text-ink-2">{operacion.descripcionCarga}</p>

      {/* la ruta */}
      <div className="mt-2.5 flex items-center gap-2 text-[12px] font-medium text-ink">
        <span>{operacion.puertoOrigen}</span>
        <span className="relative h-px flex-1 bg-black/12">
          <span className="absolute -right-px -top-[3px] border-y-[3.5px] border-l-[6px] border-y-transparent border-l-black/35" />
        </span>
        <span>{operacion.destinoCiudad}</span>
      </div>

      <div className="mt-3 flex items-end justify-between border-t border-black/5 pt-2.5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.06em] text-mut">Zarpe</p>
          <p className="text-[12px] font-semibold text-ink-2">
            {zarpe}
            {cuenta && <span className="ml-1 font-normal text-mut">· {cuenta}</span>}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.06em] text-mut">FOB</p>
          <p className="text-[12px] font-semibold text-ink-2">
            USD {operacion.valorFobUsd.toLocaleString("es-CO")}
          </p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <p className="truncate text-[10.5px] text-mut">{comprador}</p>
        <Link
          href={`/operacion/${operacion.id}`}
          className="shrink-0 text-[11px] font-semibold text-accent hover:underline"
        >
          expediente →
        </Link>
      </div>
      </div>
    </div>
  );
}
