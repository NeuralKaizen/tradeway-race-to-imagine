"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CUELLOS,
  DURACION_ETAPAS,
  KPIS,
  POR_FASE,
  type Kpi,
} from "@/lib/fixtures/analisis";

const TENDENCIA: Record<Kpi["tendencia"], string> = {
  buena: "text-emerald-600",
  mala: "text-red-600",
  neutra: "text-ink",
};

export default function AnalisisPage() {
  const [corriendo, setCorriendo] = useState(false);
  const [analizado, setAnalizado] = useState(true);

  const correr = () => {
    setCorriendo(true);
    setAnalizado(false);
    // El Analista corre bajo demanda (spec §6); hoy simulamos su latencia.
    setTimeout(() => {
      setCorriendo(false);
      setAnalizado(true);
    }, 1800);
  };

  const totalActivos = POR_FASE.reduce((s, f) => s + f.cantidad, 0);

  return (
    <main className="relative flex-1 min-w-0 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-8 py-7">
        {/* encabezado */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-[19px] font-semibold text-ink">Análisis</h1>
            <p className="text-[12.5px] text-mut">
              Panorama de la operación · 214 embarques en 18 meses
            </p>
          </div>
          <button
            onClick={correr}
            disabled={corriendo}
            className="glass-soft relative flex items-center gap-2 rounded-xl px-4 py-2 text-[12px] font-semibold text-ink-2 transition-all hover:scale-[1.03] hover:!bg-white/85 disabled:opacity-60"
          >
            <span className={corriendo ? "animate-spin" : ""}>◍</span>
            {corriendo ? "El Analista está midiendo…" : "Correr análisis"}
          </button>
        </div>

        {/* KPIs */}
        <div className="mb-5 grid grid-cols-4 gap-4">
          {KPIS.map((k) => (
            <div key={k.id} className="glass glass-sheen relative rounded-2xl px-5 py-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-mut">
                {k.etiqueta}
              </p>
              <p className={`mt-1 text-[26px] font-bold leading-none ${TENDENCIA[k.tendencia]}`}>
                {k.valor}
              </p>
              <p className="mt-1.5 text-[11px] text-mut">{k.detalle}</p>
            </div>
          ))}
        </div>

        <div className="mb-5 grid grid-cols-5 gap-4">
          {/* embarques por fase */}
          <div className="glass glass-sheen relative col-span-2 rounded-2xl px-5 py-4">
            <p className="mb-3 text-[12px] font-semibold text-ink">
              Embarques activos por fase · {totalActivos}
            </p>
            <div className="flex flex-col gap-2.5">
              {POR_FASE.map((f) => (
                <div key={f.fase} className="flex items-center gap-3">
                  <span className="w-24 text-[11.5px] text-ink-2">{f.fase}</span>
                  <div className="h-5 flex-1 overflow-hidden rounded-md bg-black/4">
                    <div
                      className="flex h-full items-center rounded-md pl-2 text-[10.5px] font-bold text-white transition-all duration-700"
                      style={{
                        width: `${(f.cantidad / totalActivos) * 100}%`,
                        background: `linear-gradient(90deg, ${f.color}cc, ${f.color})`,
                        boxShadow: `0 2px 8px ${f.color}55`,
                      }}
                    >
                      {f.cantidad}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* duración por etapa vs benchmark */}
          <div className="glass glass-sheen relative col-span-3 rounded-2xl px-5 py-4">
            <p className="mb-1 text-[12px] font-semibold text-ink">
              Duración promedio por etapa
              <span className="ml-2 font-normal text-mut">vs. exportadoras similares</span>
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              {DURACION_ETAPAS.map((e) => {
                const max = 5;
                const exceso = e.dias > e.benchmark * 1.3;
                return (
                  <div key={e.etapa} className="flex items-center gap-3">
                    <span className="w-44 text-[11.5px] text-ink-2">{e.etapa}</span>
                    <div className="relative h-5 flex-1 rounded-md bg-black/4">
                      <div
                        className="h-full rounded-md transition-all duration-700"
                        style={{
                          width: `${(e.dias / max) * 100}%`,
                          background: exceso
                            ? "linear-gradient(90deg,#f59e0bcc,#ef4444)"
                            : "linear-gradient(90deg,#3b82f6cc,#3b82f6)",
                          boxShadow: exceso ? "0 2px 8px #ef444455" : "0 2px 8px #3b82f655",
                        }}
                      />
                      {/* marca del benchmark */}
                      <div
                        className="absolute top-[-3px] h-[26px] w-[2px] rounded bg-ink/50"
                        style={{ left: `${(e.benchmark / max) * 100}%` }}
                        title={`benchmark ${e.benchmark} días`}
                      />
                    </div>
                    <span
                      className={`w-16 text-right text-[11.5px] font-semibold ${exceso ? "text-red-600" : "text-ink-2"}`}
                    >
                      {e.dias.toLocaleString("es-CO")} días
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="mt-2.5 text-[10.5px] text-mut">
              La línea oscura marca el benchmark. Alistamiento y normativa son tus etapas lentas.
            </p>
          </div>
        </div>

        {/* cuellos de botella del Analista */}
        <div className="mb-2 flex items-center gap-2">
          <p className="text-[12px] font-semibold text-ink">
            Cuellos de botella detectados
          </p>
          {analizado && (
            <span className="rounded-full bg-emerald-100/80 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              análisis al día
            </span>
          )}
        </div>

        <div className={`grid grid-cols-2 gap-4 transition-opacity duration-500 ${corriendo ? "opacity-40" : ""}`}>
          {CUELLOS.map((c, i) => (
            <div key={c.id} className="glass glass-sheen relative rounded-2xl px-5 py-4">
              <div className="mb-2 flex items-start gap-2.5">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#ef4444] text-[11px] font-bold text-white shadow-[0_4px_10px_-2px_rgba(239,68,68,.5)]">
                  {i + 1}
                </span>
                <h2 className="text-[13.5px] font-semibold leading-snug text-ink">{c.titulo}</h2>
              </div>
              <p className="text-[12px] leading-relaxed text-ink-2/90">{c.hallazgo}</p>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {c.evidencia.map((ev) =>
                  ev.startsWith("EXP-") ? (
                    <Link
                      key={ev}
                      href={`/operacion/${ev}`}
                      className="rounded-md border border-black/8 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-accent transition-colors hover:bg-white"
                    >
                      {ev}
                    </Link>
                  ) : (
                    <span
                      key={ev}
                      className="rounded-md border border-black/8 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-accent"
                    >
                      {ev}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-3 rounded-xl border border-amber-200/70 bg-amber-50/50 px-3.5 py-2.5">
                <p className="text-[11px] font-semibold text-ink">💡 {c.recomendacion}</p>
                <p className="mt-1 text-[10.5px] text-mut">
                  Impacto: {c.impacto} · Ahorro estimado: <b className="text-ink-2">{c.ahorroEstimado}</b>
                </p>
              </div>

              <div className="mt-3 flex gap-2">
                <button className="rounded-lg bg-accent px-3.5 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_4px_10px_-2px_rgba(47,124,246,.5)] transition-transform hover:scale-[1.03]">
                  Crear regla automática
                </button>
                <button className="glass-soft rounded-lg px-3.5 py-1.5 text-[11.5px] font-medium text-ink-2">
                  Ver evidencia completa
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
