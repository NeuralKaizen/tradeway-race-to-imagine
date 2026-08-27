"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Accion, Evento, Hallazgo, Operacion } from "@/lib/types";
import { agentePorId } from "@/lib/fixtures/agentes";

/**
 * La consola: vista dividida. A la izquierda la Terminal (qué está
 * haciendo el sistema); a la derecha los Pendientes (qué espera una
 * decisión). La historia completa vive en el expediente.
 */

const RESULTADO: Record<
  NonNullable<Evento["resultado"]>,
  { label: string; cls: string }
> = {
  listo: { label: "listo", cls: "bg-emerald-100/80 text-emerald-700" },
  todo_bien: { label: "todo bien", cls: "bg-emerald-100/80 text-emerald-700" },
  revisar: { label: "revisar", cls: "bg-amber-100/80 text-amber-700" },
  bloquea: { label: "bloquea", cls: "bg-red-100/80 text-red-700" },
  en_espera: { label: "en espera", cls: "bg-slate-200/70 text-slate-600" },
  tu_turno: { label: "tu turno", cls: "bg-blue-100/80 text-blue-700" },
};

const hora = (iso: string) =>
  new Date(iso).toLocaleTimeString("es-CO", { hour12: false });

export function Console({
  operacion,
  eventos,
  hallazgos,
  acciones,
  altura,
  onAltura,
}: {
  operacion: Operacion;
  eventos: Evento[];
  hallazgos: Hallazgo[];
  acciones: Accion[];
  altura: number;
  onAltura: (px: number) => void;
}) {
  const [raw, setRaw] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const eventosAgente = eventos.filter((e) => e.terminal || e.traza);
  const pendientes = hallazgos.length + acciones.length;

  // La terminal sigue el flujo: al llegar un evento, baja sola.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [eventosAgente.length]);

  // Redimensionado vertical por arrastre del borde superior.
  const drag = useRef<{ y0: number; h0: number } | null>(null);
  const onDragStart = (e: React.PointerEvent) => {
    drag.current = { y0: e.clientY, h0: altura };
    const move = (ev: PointerEvent) => {
      if (!drag.current) return;
      const nueva = drag.current.h0 + (drag.current.y0 - ev.clientY);
      onAltura(Math.min(Math.max(nueva, 148), Math.round(window.innerHeight * 0.62)));
    };
    const up = () => {
      drag.current = null;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div
      className="glass glass-sheen absolute bottom-4.5 left-4.5 right-95 z-20 flex flex-col"
      style={{ height: altura }}
    >
      {/* asa de redimensionado */}
      <div
        onPointerDown={onDragStart}
        className="group absolute -top-1.5 left-0 right-0 z-10 flex h-3.5 cursor-row-resize items-center justify-center"
        title="Arrastra para redimensionar"
      >
        <span className="h-1 w-10 rounded-full bg-black/12 transition-all group-hover:w-16 group-hover:bg-accent/50" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* ── Terminal ── */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center gap-2 border-b border-black/5 px-4 py-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-ink">
              Terminal
            </span>
            <span className="text-[10.5px] text-mut">· {operacion.id}</span>
            <button
              onClick={() => setRaw(!raw)}
              title="Alternar traza técnica"
              className={`ml-auto rounded-lg border px-2 py-0.5 font-mono text-[10px] font-bold transition-all ${
                raw
                  ? "border-ink bg-ink text-white"
                  : "border-black/10 bg-white/70 text-mut hover:text-ink"
              }`}
            >
              {"</>"}
            </button>
          </div>

          <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-1.5 py-2 font-mono text-[11.5px]">
            {eventosAgente.length === 0 && (
              <p className="px-3 py-2 font-sans text-[12px] text-mut">
                Sin actividad de agentes en esta operación todavía.
              </p>
            )}
            {eventosAgente.map((e) => {
              const ag = agentePorId(e.actor.id);
              return (
                <div
                  key={e.id}
                  className="ev-enter flex items-baseline gap-3 rounded-lg px-3 py-[3.5px] hover:bg-white/50"
                >
                  <span className="w-14 shrink-0 text-[10.5px] text-mut-2">
                    {hora(e.ocurridoEn)}
                  </span>
                  <span
                    className="w-21 shrink-0 text-[11px] font-bold"
                    style={{ color: ag.color }}
                  >
                    {ag.nombre}
                  </span>
                  <span className="leading-relaxed text-ink-2">
                    {raw ? e.traza ?? e.terminal : e.terminal ?? e.descripcion}
                  </span>
                  <span className="min-w-6 flex-1 self-center border-b border-dotted border-black/12" />
                  {e.resultado && !raw && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-px font-sans text-[10px] font-bold ${RESULTADO[e.resultado].cls}`}
                    >
                      {RESULTADO[e.resultado].label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Pendientes ── */}
        <div className="flex w-88 shrink-0 flex-col border-l border-black/5">
          <div className="flex shrink-0 items-center gap-2 border-b border-black/5 px-4 py-2">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-ink">
              Pendientes
            </span>
            {pendientes > 0 && (
              <span className="rounded-full bg-red-100/90 px-1.5 text-[9.5px] font-bold text-red-700">
                {pendientes}
              </span>
            )}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {pendientes === 0 && (
              <p className="px-1 py-2 text-[12px] text-mut">
                Nada espera tu decisión en esta operación. 🎉
              </p>
            )}

            <div className="flex flex-col gap-2">
              {hallazgos.map((h) => {
                const ag = agentePorId(h.agente);
                const critica = h.severidad === "critica";
                return (
                  <div
                    key={h.id}
                    className={`rounded-xl border px-3 py-2.5 ${
                      critica
                        ? "border-red-200/80 bg-red-50/60"
                        : "border-amber-200/80 bg-amber-50/50"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="rounded px-1.5 py-px text-[9px] font-bold text-white"
                        style={{ background: ag.color }}
                      >
                        {ag.nombre}
                      </span>
                      <span className="text-[11px]">{critica ? "🔴" : "⚠"}</span>
                    </div>
                    <p className="mt-1 text-[12px] font-semibold leading-snug text-ink">
                      {h.titulo}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-2/85">
                      {h.detalle}
                    </p>
                    <div className="mt-2 flex gap-1.5">
                      <button className="rounded-lg bg-accent px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-[0_3px_8px_-2px_rgba(47,124,246,.5)] transition-transform hover:scale-[1.03]">
                        {critica ? "Solicitar a la finca" : "Corregir"}
                      </button>
                      {h.casosRelacionados.length > 0 && (
                        <Link
                          href={`/operacion/${h.casosRelacionados[0]}`}
                          className="rounded-lg border border-black/8 bg-white/70 px-2.5 py-1 text-[10.5px] font-medium text-ink-2 hover:bg-white"
                        >
                          {h.casosRelacionados.length} casos previos
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}

              {acciones.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-blue-200/80 bg-blue-50/50 px-3 py-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-ag-logistica px-1.5 py-px text-[9px] font-bold text-white">
                      Logística
                    </span>
                    <span className="text-[11px]">✋</span>
                  </div>
                  <p className="mt-1 text-[12px] font-semibold leading-snug text-ink">
                    {a.titulo}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-ink-2/85">
                    {a.detalle}
                  </p>
                  <div className="mt-2 flex gap-1.5">
                    <button className="rounded-lg bg-accent px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-[0_3px_8px_-2px_rgba(47,124,246,.5)]">
                      Aprobar cambio
                    </button>
                    <button className="rounded-lg border border-black/8 bg-white/70 px-2.5 py-1 text-[10.5px] font-medium text-ink-2 hover:bg-white">
                      Alternativas
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
