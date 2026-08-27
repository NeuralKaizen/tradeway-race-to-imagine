"use client";

import Link from "next/link";

/**
 * Panel del second brain. Conversación con jerarquía: pregunta breve,
 * respuesta en frases cortas, evidencia como fila etiquetada y la
 * mejora sugerida como tarjeta de cifras — no tres párrafos del mismo
 * peso. Cuando exista el backend, consume /api/memoria/chat.
 */
export function MemoriaPanel() {
  return (
    <aside className="glass glass-memoria glass-sheen relative flex min-h-0 flex-1 flex-col">
      <header className="flex shrink-0 items-center gap-2 border-b border-[#6d5ef0]/10 px-4 py-2.5">
        <span className="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#6d5ef0] text-[11px] text-white shadow-[0_4px_10px_-2px_rgba(14,165,233,.5)]">
          ✦
        </span>
        <h2 className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4c4a9e]">
          Memoria de Andinas
        </h2>
        <span className="ml-auto text-[9.5px] font-medium text-[#6d5ef0]/60">
          inteligencia de la empresa
        </span>
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {/* pregunta */}
        <div className="glass-soft ml-12 rounded-2xl rounded-tr-md !bg-blue-50/70 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink">
          ¿Por qué nos pasa siempre lo mismo con Europa?
        </div>

        <p className="text-[10.5px] text-mut-2">◍ revisé 214 embarques · 1,2 s</p>

        {/* respuesta: frases cortas, una idea por línea */}
        <div className="glass-soft rounded-2xl rounded-tl-md px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-2">
          <p>
            Es el <b className="text-ink">cuarto embarque</b> a la UE frenado por EUDR.
          </p>
          <p className="mt-1.5">
            En los cuatro, el polígono de la finca se pidió con{" "}
            <b className="text-ink">menos de 5 días</b> de anticipación al zarpe.
          </p>

          <div className="mt-3 border-t border-black/5 pt-2.5">
            <p className="mb-1.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-mut">
              Evidencia
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["EXP-2244", "EXP-2261", "EXP-2277"].map((c) => (
                <Link
                  key={c}
                  href={`/operacion/${c}`}
                  className="rounded-md border border-black/8 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-accent transition-colors hover:bg-white"
                >
                  {c}
                </Link>
              ))}
              <span className="rounded-md border border-black/8 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                Incidencia #221
              </span>
            </div>
          </div>
        </div>

        {/* mejora sugerida: tarjeta de cifras, no párrafo */}
        <div className="overflow-hidden rounded-2xl border border-amber-200/80 bg-amber-50/60">
          <div className="flex items-center gap-2 border-b border-amber-200/60 bg-amber-100/50 px-3.5 py-2">
            <span className="text-[12px]">💡</span>
            <p className="text-[11px] font-bold uppercase tracking-[0.05em] text-amber-800">
              Mejora sugerida
            </p>
          </div>
          <div className="px-3.5 py-3">
            <p className="text-[12.5px] font-medium leading-snug text-ink">
              Pedir el polígono en T-15 al crear la operación, no en T-4.
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white/80 px-3 py-2 text-center">
                <p className="text-[15px] font-bold leading-none text-ink">2,8 días</p>
                <p className="mt-1 text-[9.5px] text-mut">menos por embarque UE</p>
              </div>
              <div className="rounded-xl bg-white/80 px-3 py-2 text-center">
                <p className="text-[15px] font-bold leading-none text-ink">USD 11.400</p>
                <p className="mt-1 text-[9.5px] text-mut">de ahorro al año</p>
              </div>
            </div>

            <button className="mt-3 w-full rounded-lg bg-accent py-1.5 text-[11.5px] font-semibold text-white shadow-[0_4px_10px_-2px_rgba(47,124,246,.5)] transition-transform hover:scale-[1.02]">
              Crear regla automática
            </button>
          </div>
        </div>
      </div>

      <footer className="shrink-0 border-t border-black/5 p-3.5">
        <div className="glass-soft flex items-center rounded-xl px-3.5 py-2.5 text-[12px] text-mut">
          Pregúntale a la memoria de tu empresa…
        </div>
      </footer>
    </aside>
  );
}
