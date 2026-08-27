import {
  boolean,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  vector,
} from "drizzle-orm/pg-core";
import type {
  ActorRef,
  AgenteId,
  EstadoOperacion,
  Producto,
  SubEstadoAduana,
  TipoChecklist,
  TipoDocumento,
} from "@/lib/types";

/**
 * Esquema de Tradeway — espejo del spec §7 y de src/lib/types.ts.
 * Instalación de UNA empresa: sin tenant_id (decisión del spec).
 * Los enums van como text tipado para iterar sin fricción de migraciones.
 */

export const organizacion = pgTable("organizacion", {
  id: text("id").primaryKey().default("default"),
  nombre: text("nombre").notNull(),
  sigla: text("sigla").notNull(),
  nit: text("nit").notNull(),
  ciudad: text("ciudad").notNull(),
  productos: jsonb("productos").$type<Producto[]>().notNull(),
});

export const contraparte = pgTable("contraparte", {
  id: text("id").primaryKey(),
  tipo: text("tipo").$type<"comprador" | "naviera" | "agencia_aduanas" | "finca">().notNull(),
  nombre: text("nombre").notNull(),
  pais: text("pais").notNull(),
});

export const operacion = pgTable(
  "operacion",
  {
    id: text("id").primaryKey(), // "EXP-2291"
    producto: text("producto").$type<Producto>().notNull(),
    descripcionCarga: text("descripcion_carga").notNull(),
    partidaArancelaria: text("partida_arancelaria").notNull(),
    incoterm: text("incoterm").notNull(),
    puertoOrigen: text("puerto_origen").notNull(),
    destinoCiudad: text("destino_ciudad").notNull(),
    destinoPais: text("destino_pais").notNull(),
    compradorId: text("comprador_id").references(() => contraparte.id),
    navieraId: text("naviera_id").references(() => contraparte.id),
    estado: text("estado").$type<EstadoOperacion>().notNull(),
    subEstadoAduana: text("sub_estado_aduana").$type<SubEstadoAduana>(),
    fechaZarpe: text("fecha_zarpe"), // ISO date
    fechaLlegadaEstimada: text("fecha_llegada_estimada"),
    valorFobUsd: integer("valor_fob_usd").notNull(),
    creadaEn: timestamp("creada_en", { withTimezone: true, mode: "string" }).notNull(),
    semaforo: text("semaforo").$type<"ok" | "atencion" | "bloqueada">().notNull(),
  },
  (t) => [index("operacion_estado_idx").on(t.estado)],
);

export const documento = pgTable("documento", {
  id: text("id").primaryKey(),
  operacionId: text("operacion_id").references(() => operacion.id).notNull(),
  tipo: text("tipo").$type<TipoDocumento>().notNull(),
  nombreArchivo: text("nombre_archivo").notNull(),
  extraccion: jsonb("extraccion").$type<Record<string, unknown>>(),
  confianzaExtraccion: doublePrecision("confianza_extraccion"),
  subidoPor: jsonb("subido_por").$type<ActorRef>().notNull(),
  subidoEn: timestamp("subido_en", { withTimezone: true, mode: "string" }).notNull(),
});

export const requisito = pgTable("requisito", {
  id: text("id").primaryKey(),
  operacionId: text("operacion_id").references(() => operacion.id).notNull(),
  checklist: text("checklist").$type<TipoChecklist>().notNull(),
  agente: text("agente").$type<AgenteId>().notNull(),
  nombre: text("nombre").notNull(),
  estado: text("estado")
    .$type<"pendiente" | "en_proceso" | "cumplido" | "bloqueado">()
    .notNull(),
  documentoId: text("documento_id"),
  hallazgoId: text("hallazgo_id"),
});

/** La tabla que hace triple trabajo: Actividad, auditoría y Memoria. */
export const evento = pgTable(
  "evento",
  {
    id: text("id").primaryKey(),
    operacionId: text("operacion_id").references(() => operacion.id).notNull(),
    actor: jsonb("actor").$type<ActorRef>().notNull(),
    tipo: text("tipo").notNull(),
    descripcion: text("descripcion").notNull(),
    terminal: text("terminal"),
    traza: text("traza"),
    resultado: text("resultado").$type<
      "listo" | "todo_bien" | "revisar" | "bloquea" | "en_espera" | "tu_turno"
    >(),
    documentoId: text("documento_id"),
    hallazgoId: text("hallazgo_id"),
    payload: jsonb("payload").$type<Record<string, unknown>>(),
    ocurridoEn: timestamp("ocurrido_en", { withTimezone: true, mode: "string" }).notNull(),
  },
  (t) => [index("evento_operacion_idx").on(t.operacionId, t.ocurridoEn)],
);

export const hallazgo = pgTable("hallazgo", {
  id: text("id").primaryKey(),
  operacionId: text("operacion_id").references(() => operacion.id).notNull(),
  agente: text("agente").$type<AgenteId>().notNull(),
  severidad: text("severidad").$type<"critica" | "media" | "baja">().notNull(),
  estado: text("estado").$type<"abierto" | "resuelto" | "descartado">().notNull(),
  titulo: text("titulo").notNull(),
  detalle: text("detalle").notNull(),
  casosRelacionados: jsonb("casos_relacionados").$type<string[]>().notNull(),
  bloqueante: boolean("bloqueante").notNull(),
  creadoEn: timestamp("creado_en", { withTimezone: true, mode: "string" }).notNull(),
  resueltoEn: timestamp("resuelto_en", { withTimezone: true, mode: "string" }),
});

export const accion = pgTable("accion", {
  id: text("id").primaryKey(),
  operacionId: text("operacion_id").references(() => operacion.id).notNull(),
  agente: text("agente").$type<AgenteId>().notNull(),
  estado: text("estado")
    .$type<"propuesta" | "aprobada" | "rechazada" | "ejecutada">()
    .notNull(),
  titulo: text("titulo").notNull(),
  detalle: text("detalle").notNull(),
  hallazgoId: text("hallazgo_id"),
  creadaEn: timestamp("creada_en", { withTimezone: true, mode: "string" }).notNull(),
  resueltaEn: timestamp("resuelta_en", { withTimezone: true, mode: "string" }),
});

/** Traza de ejecución de cada agente: alimenta la vista </> y el modo ensayo. */
export const corrida = pgTable(
  "corrida",
  {
    id: text("id").primaryKey(),
    operacionId: text("operacion_id").references(() => operacion.id).notNull(),
    agente: text("agente").$type<AgenteId>().notNull(),
    paso: integer("paso").notNull(),
    entrada: jsonb("entrada").$type<Record<string, unknown>>(),
    salida: jsonb("salida").$type<Record<string, unknown>>(),
    latenciaMs: integer("latencia_ms"),
    confianza: doublePrecision("confianza"),
    costoUsd: doublePrecision("costo_usd"),
    ocurridoEn: timestamp("ocurrido_en", { withTimezone: true, mode: "string" }).notNull(),
  },
  (t) => [index("corrida_operacion_idx").on(t.operacionId, t.paso)],
);

/** Reglas de compliance por destino+partida, y las propias del cliente. */
export const regla = pgTable("regla", {
  id: text("id").primaryKey(),
  destinoPais: text("destino_pais"), // null = aplica a todos
  partidaArancelaria: text("partida_arancelaria"), // prefijo, null = todas
  nombre: text("nombre").notNull(),
  descripcion: text("descripcion").notNull(),
  fundamento: text("fundamento"), // "EUDR 2023/1115 art. 9"
  origen: text("origen").$type<"normativa" | "cliente">().notNull(),
  activa: boolean("activa").notNull().default(true),
});

/**
 * Capa semántica de la memoria: chunks de texto con embedding.
 * fuente/fuenteId apuntan al evento, documento o hallazgo de origen.
 */
export const memoriaChunk = pgTable(
  "memoria_chunk",
  {
    id: text("id").primaryKey(),
    fuente: text("fuente").$type<"evento" | "documento" | "hallazgo">().notNull(),
    fuenteId: text("fuente_id").notNull(),
    operacionId: text("operacion_id"),
    contenido: text("contenido").notNull(),
    embedding: vector("embedding", { dimensions: 1536 }),
  },
  (t) => [
    index("memoria_chunk_embedding_idx").using("hnsw", t.embedding.op("vector_cosine_ops")),
  ],
);

/**
 * Capa destilada: conclusiones del Analista con su evidencia.
 * El foso del producto (spec §8).
 */
export const conclusion = pgTable("conclusion", {
  id: text("id").primaryKey(),
  titulo: text("titulo").notNull(),
  detalle: text("detalle").notNull(),
  evidencia: jsonb("evidencia").$type<string[]>().notNull(),
  impacto: text("impacto"),
  recomendacion: text("recomendacion"),
  ahorroEstimado: text("ahorro_estimado"),
  estado: text("estado").$type<"propuesta" | "confirmada" | "descartada">().notNull(),
  creadaEn: timestamp("creada_en", { withTimezone: true, mode: "string" }).notNull(),
});
