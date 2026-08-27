import { neon } from "@neondatabase/serverless";

/** Habilita pgvector antes del push del esquema (la columna vector lo exige). */
async function main() {
  const sql = neon(process.env.DATABASE_URL!);
  await sql`CREATE EXTENSION IF NOT EXISTS vector`;
  console.log("✓ extensión pgvector habilitada");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
