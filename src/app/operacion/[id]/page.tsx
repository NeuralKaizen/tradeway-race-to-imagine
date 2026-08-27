"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ActividadTimeline } from "@/components/ActividadTimeline";
import { getExpediente } from "@/lib/expediente";
import { agentePorId } from "@/lib/fixtures/agentes";
import { CONTRAPARTES } from "@/lib/fixtures/organizacion";
import { TIPO_DOC_LABEL } from "@/lib/fixtures/documentos";
import type { EstadoOperacion } from "@/lib/types";

const ESTADO_LABEL: Record<EstadoOperacion, string> = {
  creada: "Creada",
  alistamiento: "Alistamiento",
  en_aduana: "En aduana",
  embarcada: "Embarcada",
  en_transito: "En tránsito",
  en_destino: "En destino",
  cerrada: "Cerrada",
};

const fecha = (iso: string | null) =>
  iso
    ? new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";

export default function ExpedientePage() {
  const { id } = useParams<{ id: string }>();
  const exp = getExpediente(decodeURIComponent(id));

  if (!exp) {
    return (
      <main className="relative flex flex-1 items-center justify-center">
        <div className="glass glass-sheen relative rounded-3xl px-10 py-12 text-center">
          <h1 className="text-[15px] font-semibold text-ink">Operación no encontrada</h1>
          <Link href="/" className="mt-2 block text-[12.5px] text-accent">
            ← Volver a la sala
          </Link>
        </div>
      </main>
    );
  }

  const { operacion: op, eventos, hallazgos, documentos } = exp;
  const comprador = CONTRAPARTES.find((c) => c.id === op.compradorId)?.nombre ?? "—";
  const naviera = op.navieraId
    ? CONTRAPARTES.find((c) => c.id === op.navieraId)?.nombre ?? "—"
    : "Aéreo";
  const cerrada = op.estado === "cerrada";

  return (
    <main className="relative flex-1 min-w-0 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-8 py-6">
        <Link
          href="/"
          className="mb-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-mut transition-colors hover:text-ink"
        >
          ← Sala de operaciones
        </Link>

        {/* encabezado del expediente */}
        <div className="glass glass-sheen relative mb-4 rounded-2xl px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-[20px] font-bold text-ink">{op.id}</h1>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                    cerrada
                      ? "bg-slate-200/80 text-slate-600"
                      : op.semaforo === "bloqueada"
                        ? "bg-red-100/90 text-red-700"
                        : op.semaforo === "atencion"
                          ? "bg-amber-100/90 text-amber-700"
                          : "bg-emerald-100/90 text-emerald-700"
                  }`}
                >
                  {ESTADO_LABEL[op.estado]}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-ink-2">
                {op.descripcionCarga} · {op.incoterm} {op.puertoOrigen} →{" "}
                {op.destinoCiudad}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-[0.06em] text-mut">Valor FOB</p>
              <p className="text-[18px] font-bold text-ink">
                USD {op.valorFobUsd.toLocaleString("es-CO")}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-4 border-t border-black/5 pt-3.5">
            {[
              ["Creada", fecha(op.creadaEn)],
              ["Zarpe", fecha(op.fechaZarpe)],
              ["Llegada", fecha(op.fechaLlegadaEstimada)],
              ["Comprador", comprador],
              ["Naviera", naviera],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-[10px] uppercase tracking-[0.06em] text-mut">{k}</p>
                <p className="mt-0.5 text-[12.5px] font-medium text-ink-2">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
          {/* línea de tiempo */}
          <div className="glass glass-sheen relative col-span-3 rounded-2xl px-6 py-5">
            <p className="mb-4 text-[12px] font-semibold text-ink">
              Expediente · {eventos.length} eventos
            </p>
            <ActividadTimeline eventos={eventos} />
          </div>

          <div className="col-span-2 flex flex-col gap-4">
            {/* hallazgos */}
            <div className="glass glass-sheen relative rounded-2xl px-5 py-4">
              <p className="mb-3 text-[12px] font-semibold text-ink">Hallazgos</p>
              {hallazgos.length === 0 && (
                <p className="text-[12px] text-mut">Sin hallazgos registrados.</p>
              )}
              <div className="flex flex-col gap-2.5">
                {hallazgos.map((h) => {
                  const ag = agentePorId(h.agente);
                  const abierto = h.estado === "abierto";
                  return (
                    <div
                      key={h.id}
                      className={`rounded-xl border px-3.5 py-3 ${
                        abierto
                          ? "border-red-200/80 bg-red-50/50"
                          : "border-black/6 bg-white/50"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="rounded-md px-1.5 py-0.5 text-[9.5px] font-bold text-white"
                          style={{ background: ag.color }}
                        >
                          {ag.nombre}
                        </span>
                        <span
                          className={`rounded-full px-2 py-px text-[9.5px] font-bold ${
                            abierto
                              ? "bg-red-100 text-red-700"
                              : "bg-emerald-100/80 text-emerald-700"
                          }`}
                        >
                          {abierto ? "abierto" : "resuelto"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-ink">
                        {h.titulo}
                      </p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-ink-2/85">
                        {h.detalle}
                      </p>
                      {h.casosRelacionados.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {h.casosRelacionados.map((c) => (
                            <Link
                              key={c}
                              href={`/operacion/${c}`}
                              className="rounded-md border border-black/8 bg-white/80 px-1.5 py-0.5 text-[10px] font-medium text-accent hover:bg-white"
                            >
                              {c}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* documentos */}
            <div className="glass glass-sheen relative rounded-2xl px-5 py-4">
              <p className="mb-3 text-[12px] font-semibold text-ink">
                Documentos · {documentos.length}
              </p>
              {documentos.length === 0 && (
                <p className="text-[12px] text-mut">Sin documentos adjuntos.</p>
              )}
              <div className="flex flex-col gap-1.5">
                {documentos.map((d) => (
                  <div
                    key={d.id}
                    className="glass-soft flex items-center gap-3 rounded-xl px-3 py-2"
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/90 text-[13px] shadow-[0_2px_6px_rgba(24,28,55,.1)]">
                      ◫
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-medium text-ink">
                        {d.nombreArchivo}
                      </span>
                      <span className="block text-[10.5px] text-mut">
                        {TIPO_DOC_LABEL[d.tipo]} · {d.subidoPor.nombre}
                      </span>
                    </span>
                    {d.confianzaExtraccion && (
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9.5px] font-bold text-blue-700">
                        {Math.round(d.confianzaExtraccion * 100)}% extraído
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
