import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "../src/db/schema";
import { ORGANIZACION, CONTRAPARTES } from "../src/lib/fixtures/organizacion";
import {
  ACCIONES,
  EVENTOS,
  HALLAZGOS,
  OPERACIONES,
  REQUISITOS,
} from "../src/lib/fixtures/operaciones";
import {
  EVENTOS_HISTORICOS,
  HALLAZGOS_HISTORICOS,
  OPERACIONES_HISTORICAS,
} from "../src/lib/fixtures/historicos";
import { DOCUMENTOS } from "../src/lib/fixtures/documentos";

/**
 * Siembra la base con el estado actual de los fixtures.
 * Idempotente: borra y reinserta. Cuando exista el generador de los 214
 * embarques (spec §11), se suma aquí.
 */
async function main() {
  const sql = neon(process.env.DATABASE_URL!);
  const db = drizzle(sql, { schema });

  console.log("→ limpiando…");
  // Orden inverso a las referencias.
  await db.delete(schema.memoriaChunk);
  await db.delete(schema.conclusion);
  await db.delete(schema.corrida);
  await db.delete(schema.accion);
  await db.delete(schema.evento);
  await db.delete(schema.requisito);
  await db.delete(schema.hallazgo);
  await db.delete(schema.documento);
  await db.delete(schema.operacion);
  await db.delete(schema.regla);
  await db.delete(schema.contraparte);
  await db.delete(schema.organizacion);

  console.log("→ organización y contrapartes…");
  await db.insert(schema.organizacion).values({ id: "default", ...ORGANIZACION });
  await db.insert(schema.contraparte).values(CONTRAPARTES);
  // Actores externos que emiten documentos/eventos sin ser contraparte comercial.
  await db.insert(schema.contraparte).values([
    { id: "ica", tipo: "agencia_aduanas", nombre: "ICA", pais: "CO" },
  ]);

  console.log("→ operaciones (activas + históricas)…");
  const ops = [...OPERACIONES, ...OPERACIONES_HISTORICAS];
  await db.insert(schema.operacion).values(ops);

  console.log("→ documentos, requisitos, hallazgos…");
  await db.insert(schema.documento).values(DOCUMENTOS);
  await db.insert(schema.requisito).values(REQUISITOS);
  await db.insert(schema.hallazgo).values([...HALLAZGOS, ...HALLAZGOS_HISTORICOS]);

  console.log("→ eventos y acciones…");
  await db.insert(schema.evento).values([...EVENTOS, ...EVENTOS_HISTORICOS]);
  await db.insert(schema.accion).values(ACCIONES);

  console.log("→ reglas de compliance base…");
  await db.insert(schema.regla).values([
    {
      id: "eudr-geoloc",
      destinoPais: null,
      partidaArancelaria: null,
      nombre: "Geolocalización EUDR (UE)",
      descripcion:
        "Polígono georreferenciado del predio de origen, obligatorio para café, flores y otros productos con riesgo de deforestación que entren a la Unión Europea.",
      fundamento: "Reglamento (UE) 2023/1115, art. 9",
      origen: "normativa",
      activa: true,
    },
    {
      id: "ica-fitosanitario",
      destinoPais: null,
      partidaArancelaria: null,
      nombre: "Certificado fitosanitario ICA",
      descripcion: "Obligatorio por embarque para productos vegetales perecederos.",
      fundamento: "Resolución ICA 448/2016",
      origen: "normativa",
      activa: true,
    },
    {
      id: "fda-prior-notice",
      destinoPais: "US",
      partidaArancelaria: null,
      nombre: "FDA Prior Notice",
      descripcion:
        "Aviso previo a la FDA para alimentos con destino a Estados Unidos, antes de la llegada de la carga.",
      fundamento: "21 CFR 1.278",
      origen: "normativa",
      activa: true,
    },
  ]);

  const conteos = {
    operaciones: ops.length,
    eventos: EVENTOS.length + EVENTOS_HISTORICOS.length,
    hallazgos: HALLAZGOS.length + HALLAZGOS_HISTORICOS.length,
    documentos: DOCUMENTOS.length,
  };
  console.log("✓ base sembrada:", conteos);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
