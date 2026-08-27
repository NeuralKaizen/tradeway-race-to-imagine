"use client";

import type { Operacion } from "@/lib/types";

const SEMAFORO: Record<Operacion["semaforo"], string> = {
  ok: "#22c55e",
  atencion: "#eab308",
  bloqueada: "#ef4444",
};

const ESTADO_LABEL: Record<Operacion["estado"], string> = {
  creada: "creada",
  alistamiento: "alistamiento",
  en_aduana: "en aduana",
  embarcada: "embarcada",
  en_transito: "en tránsito",
  en_destino: "en destino",
  cerrada: "cerrada",
};

export function OpsColumn({
  operaciones,
  seleccionada,
  onSelect,
  hallazgosAbiertos,
}: {
  operaciones: Operacion[];
  seleccionada: string;
  onSelect: (id: string) => void;
  hallazgosAbiertos: Record<string, number>;
}) {
  return (
    <aside className="glass-panel z-20 w-60 shrink-0 overflow-y-auto px-3 py-4">
      <p className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-[0.09em] text-mut">
        Operaciones activas
      </p>
      <div className="flex flex-col gap-1">
        {operaciones.map((op) => {
          const sel = op.id === seleccionada;
          const abiertos = hallazgosAbiertos[op.id] ?? 0;
          return (
            <button
              key={op.id}
              onClick={() => onSelect(op.id)}
              className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-all duration-200 ${
                sel
                  ? "glass-soft !bg-white/85 shadow-[0_8px_18px_-6px_rgba(47,124,246,.28)]"
                  : "hover:bg-white/45"
              }`}
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{
                  background: SEMAFORO[op.semaforo],
                  boxShadow: `0 0 8px ${SEMAFORO[op.semaforo]}66`,
                }}
              />
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-[13px] font-semibold ${sel ? "text-accent" : "text-ink"}`}
                >
                  {op.id}
                </span>
                <span className="block truncate text-[11.5px] text-mut">
                  {op.descripcionCarga.split("·")[0].trim()} · {op.destinoCiudad}
                </span>
                <span className="block text-[10.5px] text-mut-2">
                  {ESTADO_LABEL[op.estado]}
                </span>
              </span>
              {abiertos > 0 && (
                <span className="rounded-full bg-red-100/90 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                  {abiertos}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
