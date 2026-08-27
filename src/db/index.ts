import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Cliente de base de datos con inicialización perezosa: el módulo se puede
 * importar en build sin DATABASE_URL (Next evalúa el nivel superior al
 * compilar). Sin Proxy — un getter plano, como recomienda la guía.
 */

function createDb() {
  const sql = neon(process.env.DATABASE_URL!);
  return drizzle(sql, { schema });
}

let _db: ReturnType<typeof createDb> | null = null;

export function getDb() {
  if (!_db) _db = createDb();
  return _db;
}

export { schema };
