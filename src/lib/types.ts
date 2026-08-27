/**
 * Tipos del dominio Tradeway.
 *
 * Espejo del modelo de datos del spec (§7) y de la máquina de estados (§6).
 * Este archivo es el CONTRATO entre frontend, backend y agentes: no se
 * cambia sin actualizar el spec.
 */

// ─── Máquina de estados (camino crítico, validado contra el proceso real) ───

export const ESTADOS_OPERACION = [
  "creada",
  "alistamiento",
  "en_aduana",
  "embarcada",
  "en_transito",
  "en_destino",
  "cerrada",
] as const;
export type EstadoOperacion = (typeof ESTADOS_OPERACION)[number];

/** Sub-estado de la fase aduanera: SAE → aforo → autorizada (DEX al zarpar). */
export type SubEstadoAduana = "sae_presentada" | "en_aforo" | "autorizada";

export type TipoAforo = "automatico" | "documental" | "fisico";

// ─── Agentes ───

export const AGENTES = [
  "recepcion",
  "documentos",
  "normativa",
  "aduana",
  "logistica",
  "memoria",
  "analista",
] as const;
export type AgenteId = (typeof AGENTES)[number];

export type NivelAutonomia = "observa" | "propone" | "actua";

export interface Agente {
  id: AgenteId;
  /** Nombre de puesto que ve el usuario: "Documentos", "Normativa"… */
  nombre: string;
  color: string;
  autonomia: NivelAutonomia;
  /** true para los cinco de la sala; Memoria y Analista viven fuera. */
  enSala: boolean;
}

// ─── Operación (el embarque) ───

export type Producto = "cafe" | "flores" | "banano";

export interface Operacion {
  id: string; // "EXP-2291"
  producto: Producto;
  descripcionCarga: string; // "Café verde · 18.400 kg"
  partidaArancelaria: string; // "0901.11"
  incoterm: string;
  puertoOrigen: string;
  destinoCiudad: string;
  destinoPais: string; // ISO-3166 alpha-2
  compradorId: string;
  navieraId: string | null;
  estado: EstadoOperacion;
  subEstadoAduana: SubEstadoAduana | null;
  fechaZarpe: string | null; // ISO date
  fechaLlegadaEstimada: string | null;
  valorFobUsd: number;
  creadaEn: string; // ISO datetime
  /** Derivado para la UI: el peor semáforo entre sus hallazgos abiertos. */
  semaforo: "ok" | "atencion" | "bloqueada";
}

// ─── Checklists paralelos del alistamiento ───

export type TipoChecklist = "documental" | "regulatorio" | "logistico";

export type EstadoRequisito = "pendiente" | "en_proceso" | "cumplido" | "bloqueado";

export interface Requisito {
  id: string;
  operacionId: string;
  checklist: TipoChecklist;
  /** Agente dueño del checklist. */
  agente: AgenteId;
  nombre: string; // "Certificado fitosanitario ICA"
  estado: EstadoRequisito;
  documentoId: string | null;
  hallazgoId: string | null;
}

// ─── Documentos ───

export type TipoDocumento =
  | "factura_comercial"
  | "packing_list"
  | "bl"
  | "certificado_origen"
  | "fitosanitario_ica"
  | "sae"
  | "dex"
  | "orden_compra"
  | "otro";

export interface Documento {
  id: string;
  operacionId: string;
  tipo: TipoDocumento;
  nombreArchivo: string;
  /** Campos extraídos por el agente Documentos. */
  extraccion: Record<string, unknown> | null;
  confianzaExtraccion: number | null;
  subidoPor: ActorRef;
  subidoEn: string;
}

// ─── Eventos: la tabla que hace triple trabajo (Actividad, auditoría, Memoria) ───

export type TipoActor = "persona" | "agente" | "externo" | "sistema";

export interface ActorRef {
  tipo: TipoActor;
  /** AgenteId si tipo==="agente"; id de usuario o contraparte en los demás. */
  id: string;
  nombre: string; // "Carolina Ruiz", "Documentos", "ICA"
}

export interface Evento {
  id: string;
  operacionId: string;
  actor: ActorRef;
  tipo: string; // "documento_subido", "validacion_completada", "hallazgo_creado"…
  /** Frase en español llano para Actividad: "Leyó la factura comercial…" */
  descripcion: string;
  /** Línea compacta para la Terminal legible: "Leyó la factura comercial" */
  terminal: string | null;
  /** Traza cruda para la vista </>: "ocr.extract(factura.pdf) → 14 campos" */
  traza: string | null;
  resultado: "listo" | "todo_bien" | "revisar" | "bloquea" | "en_espera" | "tu_turno" | null;
  documentoId: string | null;
  hallazgoId: string | null;
  payload: Record<string, unknown> | null;
  ocurridoEn: string;
}

// ─── Hallazgos y acciones ───

export type Severidad = "critica" | "media" | "baja";
export type EstadoHallazgo = "abierto" | "resuelto" | "descartado";

export interface Hallazgo {
  id: string;
  operacionId: string;
  agente: AgenteId;
  severidad: Severidad;
  estado: EstadoHallazgo;
  titulo: string; // "Falta la geolocalización de la finca (EUDR)"
  detalle: string;
  /** Ids de operaciones históricas con el mismo patrón, si la Memoria las encontró. */
  casosRelacionados: string[];
  /** true si bloquea la transición de estado de la operación. */
  bloqueante: boolean;
  creadoEn: string;
  resueltoEn: string | null;
}

export type EstadoAccion = "propuesta" | "aprobada" | "rechazada" | "ejecutada";

export interface Accion {
  id: string;
  operacionId: string;
  agente: AgenteId;
  estado: EstadoAccion;
  titulo: string; // "Mover el booking al 9 de mayo"
  detalle: string;
  hallazgoId: string | null;
  creadaEn: string;
  resueltaEn: string | null;
}

// ─── Contrapartes y organización ───

export type TipoContraparte = "comprador" | "naviera" | "agencia_aduanas" | "finca";

export interface Contraparte {
  id: string;
  tipo: TipoContraparte;
  nombre: string;
  pais: string;
}

export interface Organizacion {
  nombre: string;
  sigla: string; // "EA"
  nit: string;
  ciudad: string;
  productos: Producto[];
}
