"use client";

import type { Operacion } from "@/lib/types";
import { AGENTES_FIXTURE } from "@/lib/fixtures/agentes";

/**
 * La sala espacial. El piso isométrico es una plataforma con grosor;
 * las estaciones (losas) se posicionan en % DENTRO del contenedor del
 * piso, sobre su eje horizontal, de modo que siempre están sobre la
 * plataforma sin importar el tamaño del viewport.
 */

const ESTACIONES = [
  { id: "recepcion", nombre: "Recepción", agente: "recepcion", x: 11 },
  { id: "documental", nombre: "Validación documental", agente: "documentos", x: 30.5 },
  { id: "normativa", nombre: "Normativa destino", agente: "normativa", x: 50 },
  { id: "aduana", nombre: "Aduana · DIAN", agente: "aduana", x: 69.5 },
  { id: "transito", nombre: "Embarque y tránsito", agente: "logistica", x: 89 },
] as const;

type Estacion = (typeof ESTACIONES)[number];

/** Dónde se para la ficha de cada operación según su estado/bloqueo. */
function estacionDe(op: Operacion): Estacion {
  switch (op.estado) {
    case "creada":
      return ESTACIONES[0];
    case "alistamiento":
      return op.semaforo === "bloqueada" ? ESTACIONES[2] : ESTACIONES[1];
    case "en_aduana":
      return ESTACIONES[3];
    default:
      return ESTACIONES[4];
  }
}

const SEMAFORO = { ok: "#22c55e", atencion: "#eab308", bloqueada: "#ef4444" } as const;

export function Room({
  operaciones,
  seleccionada,
  onSelect,
  holguraInferior = 274,
}: {
  operaciones: Operacion[];
  seleccionada: string;
  onSelect: (id: string) => void;
  /** Espacio reservado abajo para la consola (px). */
  holguraInferior?: number;
}) {
  const bloqueada = operaciones.find((o) => o.semaforo === "bloqueada");
  const estacionHot = bloqueada ? estacionDe(bloqueada).id : null;

  const porEstacion = new Map<string, Operacion[]>();
  for (const op of operaciones) {
    const est = estacionDe(op);
    porEstacion.set(est.id, [...(porEstacion.get(est.id) ?? []), op]);
  }

  return (
    // right-95 deja fuera la franja del panel de Memoria: el piso se
    // centra en el espacio realmente libre. La holgura inferior sigue a
    // la consola cuando el usuario la redimensiona.
    <div
      className="absolute left-0 right-95 top-12 select-none transition-[bottom] duration-150"
      style={{ bottom: holguraInferior }}
    >
      {/* burbuja de alerta */}
      {bloqueada && (
        <button
          onClick={() => onSelect(bloqueada.id)}
          className="glass glass-sheen float-soft absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-2xl px-4 py-2 text-[12px] font-semibold text-red-700 transition-transform hover:scale-105"
        >
          ⚠ {bloqueada.id} bloqueado en Normativa
        </button>
      )}

      {/* contenedor del piso: todo lo espacial vive en % de esta caja */}
      <div className="absolute left-1/2 top-[54%] aspect-[2.05/1] w-[min(80%,720px)] -translate-x-1/2 -translate-y-1/2">
        <div className="iso-floor-depth" />
        <div className="iso-floor" />

        {/* camino que conecta las estaciones, sobre el eje del rombo */}
        <div className="iso-path left-[11%] right-[11%] top-1/2 -translate-y-1/2" />

        {/* estaciones sobre el eje horizontal del rombo */}
        {ESTACIONES.map((est) => {
          const agente = AGENTES_FIXTURE.find((a) => a.id === est.agente)!;
          const hot = est.id === estacionHot;
          const fichas = porEstacion.get(est.id) ?? [];
          const ocupada = fichas.length > 0;
          return (
            <div
              key={est.id}
              className="absolute z-[1] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${est.x}%`, top: "50%" }}
            >
              {/* halo de color del agente sobre el piso */}
              <div
                className="absolute left-1/2 top-1/2 h-14 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl"
                style={{ background: agente.color, opacity: hot ? 0.28 : ocupada ? 0.16 : 0.08 }}
              />
              {/* losa isométrica */}
              <div className={`iso-tile mx-auto size-16 ${hot ? "iso-tile-hot" : ""}`} />

              {/* agente de pie en el centro de la losa */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2">
                <span
                  className="iso-shadow top-[6px] h-2.5 w-8"
                  style={{ opacity: ocupada ? 0.85 : 0.45 }}
                />
                <span
                  className={`absolute bottom-[2px] left-1/2 grid size-8 -translate-x-1/2 place-items-center rounded-full border-[2.5px] border-white text-[11px] font-bold shadow-[0_6px_14px_rgba(24,28,55,.35)] ${
                    ocupada ? "agent-busy float-soft" : "opacity-80"
                  }`}
                  style={{ background: agente.color, color: "#fff" }}
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "radial-gradient(60% 45% at 32% 22%, rgba(255,255,255,.65), transparent 60%)",
                    }}
                  />
                  {agente.nombre[0]}
                </span>
              </div>

              {/* nombre de la estación, bajo la losa */}
              <p className="absolute left-1/2 top-[calc(100%+16px)] w-32 -translate-x-1/2 text-center text-[11px] font-medium leading-tight text-ink-2/75">
                {est.nombre}
              </p>

              {/* fichas de embarque en esta estación */}
              {fichas.length > 0 && (
                <div className="absolute left-1/2 top-[calc(100%+40px)] flex w-40 -translate-x-1/2 flex-wrap justify-center gap-1">
                  {fichas.map((op) => (
                    <button
                      key={op.id}
                      onClick={() => onSelect(op.id)}
                      className={`glass-soft flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[10px] font-semibold text-ink transition-all hover:scale-105 ${
                        op.id === seleccionada
                          ? "!bg-white ring-1 ring-accent/50 shadow-[0_6px_14px_-4px_rgba(47,124,246,.4)]"
                          : ""
                      }`}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{
                          background: SEMAFORO[op.semaforo],
                          boxShadow: `0 0 6px ${SEMAFORO[op.semaforo]}88`,
                        }}
                      />
                      {op.id}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
