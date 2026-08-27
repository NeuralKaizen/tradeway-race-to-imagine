"use client";

import type { Evento } from "@/lib/types";

/**
 * El expediente como línea de tiempo: eventos agrupados por día, con el
 * color del actor que los originó. Se usa en la pestaña Actividad de la
 * consola y en la página de expediente.
 */

const ACTOR_STYLE: Record<string, { dot: string; chip: string }> = {
  persona: { dot: "border-teal-600", chip: "bg-teal-50 text-teal-700" },
  agente: { dot: "border-blue-500", chip: "bg-blue-50 text-blue-700" },
  externo: { dot: "border-amber-600", chip: "bg-amber-50 text-amber-700" },
  sistema: { dot: "border-slate-400", chip: "bg-slate-100 text-slate-600" },
};

const hora = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-CO", { hour12: false });

export function ActividadTimeline({ eventos }: { eventos: Evento[] }) {
  const dias = new Map<string, Evento[]>();
  for (const e of eventos) {
    const dia = new Date(e.ocurridoEn).toLocaleDateString("es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    dias.set(dia, [...(dias.get(dia) ?? []), e]);
  }

  return (
    <div className="relative border-l-2 border-black/6 pl-6">
      {[...dias.entries()].map(([dia, evs]) => (
        <div key={dia}>
          <p className="mb-2.5 mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-mut-2 first:mt-0">
            {dia}
          </p>
          {evs.map((e) => {
            const st = ACTOR_STYLE[e.actor.tipo];
            return (
              <div key={e.id} className="relative mb-3 grid grid-cols-[46px_1fr] gap-3">
                <span
                  className={`absolute -left-[31px] top-1 size-3 rounded-full border-2 bg-white ${st.dot}`}
                />
                <span className="pt-px font-mono text-[10.5px] text-mut-2">
                  {hora(e.ocurridoEn).slice(0, 5)}
                </span>
                <p className="text-[12.5px] leading-relaxed text-ink-2">
                  <span
                    className={`mr-2 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${st.chip}`}
                  >
                    {e.actor.nombre}
                  </span>
                  {e.descripcion}
                </p>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
