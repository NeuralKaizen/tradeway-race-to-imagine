"use client";

import { useMemo, useState } from "react";
import { OpsColumn } from "@/components/shell/OpsColumn";
import { Room } from "@/components/sala/Room";
import { Console } from "@/components/sala/Console";
import { MemoriaPanel } from "@/components/sala/MemoriaPanel";
import { OperacionBrief } from "@/components/sala/OperacionBrief";
import { useSala } from "@/lib/useSala";

export default function SalaPage() {
  const { operaciones, eventos, hallazgos, acciones, reproducir } = useSala();
  const [opId, setOpId] = useState("EXP-2291");
  // Altura de la consola en px; el piso de la sala se reacomoda con ella.
  const [alturaConsola, setAlturaConsola] = useState(232);

  const hallazgosAbiertos = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const h of hallazgos) {
      if (h.estado === "abierto") counts[h.operacionId] = (counts[h.operacionId] ?? 0) + 1;
    }
    return counts;
  }, [hallazgos]);

  const eventosOp = useMemo(
    () => eventos.filter((e) => e.operacionId === opId),
    [eventos, opId],
  );
  const hallazgosOp = useMemo(
    () => hallazgos.filter((h) => h.operacionId === opId && h.estado === "abierto"),
    [hallazgos, opId],
  );
  const accionesOp = useMemo(
    () => acciones.filter((a) => a.operacionId === opId && a.estado === "propuesta"),
    [acciones, opId],
  );
  const operacion = operaciones.find((o) => o.id === opId) ?? operaciones[0];

  return (
    <main className="relative flex-1 min-w-0 flex">
      <OpsColumn
        operaciones={operaciones}
        seleccionada={opId}
        onSelect={setOpId}
        hallazgosAbiertos={hallazgosAbiertos}
      />

      {/* El lienzo: la sala es el fondo de la sección */}
      <section className="relative flex-1 min-w-0">
        <header className="absolute left-6 top-4.5 z-10 flex items-baseline gap-2.5">
          <h1 className="text-[13.5px] font-semibold text-ink">Sala de operaciones</h1>
          <p className="text-[12px] text-mut">{operaciones.length} embarques en curso</p>
        </header>

        {/* Reproducir cascada — control de demo; el disparador real será
            arrastrar el PDF del escenario (spec §4) */}
        <button
          onClick={reproducir}
          className="glass-soft absolute right-98 top-4 z-10 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11.5px] font-semibold text-ink-2 transition-all hover:scale-105 hover:!bg-white/85"
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13l11-6.5-11-6.5Z" />
          </svg>
          Reproducir cascada
        </button>

        <Room
          operaciones={operaciones}
          seleccionada={opId}
          onSelect={setOpId}
          holguraInferior={alturaConsola + 34}
        />

        {/* Tarjetas flotantes */}
        <Console
          operacion={operacion}
          eventos={eventosOp}
          hallazgos={hallazgosOp}
          acciones={accionesOp}
          altura={alturaConsola}
          onAltura={setAlturaConsola}
        />
        {/* columna derecha flotante: brief de la operación + memoria */}
        <div className="absolute bottom-4.5 right-4.5 top-4.5 z-20 flex w-86 flex-col gap-4">
          <OperacionBrief
            operacion={operacion}
            hallazgosAbiertos={hallazgosAbiertos[operacion.id] ?? 0}
          />
          <MemoriaPanel />
        </div>
      </section>
    </main>
  );
}
