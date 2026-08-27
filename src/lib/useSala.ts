"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Snapshot, SalaMsg } from "@/lib/sim/escenario";
import { getEstadoCompleto, getSnapshot } from "@/lib/sim/escenario";

/**
 * Estado vivo de la sala: snapshot inicial + mensajes del stream SSE.
 *
 * Este hook es el ÚNICO punto donde la interfaz toca datos. Hoy el snapshot
 * viene del módulo de simulación y el stream de /api/eventos/stream; cuando
 * exista el backend real, el snapshot vendrá de /api/sala y el stream del
 * orquestador — sin cambiar ningún componente.
 */

function aplicar(estado: Snapshot, msg: SalaMsg): Snapshot {
  switch (msg.type) {
    case "evento":
      // Idempotente por id: React StrictMode y las reconexiones no duplican.
      if (estado.eventos.some((e) => e.id === msg.data.id)) return estado;
      return { ...estado, eventos: [...estado.eventos, msg.data] };
    case "hallazgo":
      if (estado.hallazgos.some((h) => h.id === msg.data.id)) return estado;
      return { ...estado, hallazgos: [...estado.hallazgos, msg.data] };
    case "accion":
      if (estado.acciones.some((a) => a.id === msg.data.id)) return estado;
      return { ...estado, acciones: [...estado.acciones, msg.data] };
    case "operacion":
      return {
        ...estado,
        operaciones: estado.operaciones.map((o) =>
          o.id === msg.data.id ? { ...o, ...msg.data } : o,
        ),
      };
  }
}

export function useSala() {
  // Por defecto la sala carga con la cascada ya ocurrida (estado rico y
  // sin dependencia del stream). "Reproducir" resetea al snapshot previo
  // y reproduce el guion en vivo vía SSE.
  const [estado, setEstado] = useState<Snapshot>(getEstadoCompleto);
  const [reproduccion, setReproduccion] = useState(0);
  const esRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (reproduccion === 0) return;
    const es = new EventSource("/api/eventos/stream");
    esRef.current = es;
    es.onmessage = (e) => {
      const msg = JSON.parse(e.data) as SalaMsg;
      setEstado((prev) => aplicar(prev, msg));
    };
    es.onerror = () => {
      // Si el servidor se cae, no reintentamos en bucle: se repone al replay.
      es.close();
    };
    return () => es.close();
  }, [reproduccion]);

  /** Reinicia la sala al estado pre-cascada y vuelve a reproducir el guion. */
  const reproducir = useCallback(() => {
    esRef.current?.close();
    setEstado(getSnapshot());
    setReproduccion((n) => n + 1);
  }, []);

  return { ...estado, reproducir };
}
