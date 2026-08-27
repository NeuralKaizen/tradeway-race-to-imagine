import type { Agente } from "@/lib/types";

export const AGENTES_FIXTURE: Agente[] = [
  { id: "recepcion", nombre: "Recepción", color: "#eab308", autonomia: "actua", enSala: true },
  { id: "documentos", nombre: "Documentos", color: "#3b82f6", autonomia: "observa", enSala: true },
  { id: "normativa", nombre: "Normativa", color: "#a855f7", autonomia: "observa", enSala: true },
  { id: "aduana", nombre: "Aduana", color: "#f97316", autonomia: "propone", enSala: true },
  { id: "logistica", nombre: "Logística", color: "#22c55e", autonomia: "propone", enSala: true },
  { id: "memoria", nombre: "Memoria", color: "#0ea5e9", autonomia: "observa", enSala: false },
  { id: "analista", nombre: "Analista", color: "#64748b", autonomia: "observa", enSala: false },
];

export const agentePorId = (id: string) =>
  AGENTES_FIXTURE.find((a) => a.id === id) ?? AGENTES_FIXTURE[1];
