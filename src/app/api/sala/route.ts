import { NextResponse } from "next/server";
import { getSnapshot } from "@/lib/sim/escenario";

/**
 * Snapshot del estado de la sala (pre-cascada).
 * Cuando exista Postgres, esta ruta consulta la base; el contrato no cambia.
 */
export async function GET() {
  return NextResponse.json(getSnapshot());
}
