# Handoff — continuar Tradeway

> Pega este texto al abrir una sesión nueva. Reemplaza al handoff anterior
> (que cerraba la fase de diseño). Última actualización: 27 de julio de 2026.

---

Continúo Tradeway, una demo de hackathon con fecha límite el **29 de julio**.
**Antes de proponer nada, lee:**

- `docs/superpowers/specs/2026-07-26-tradeway-design.md` — el diseño aprobado, fuente de verdad.
- `src/lib/types.ts` — el contrato de dominio congelado (estados, checklists, eventos).
- Este archivo completo.

## Qué es Tradeway

Plataforma B2B que automatiza operaciones de exportación colombianas con una
suite de siete microagentes de IA y una memoria de tres capas por empresa.
Instalación de una sola empresa (Exportaciones Andinas S.A.S., ficticia).
Narrativa de demo: **detecta → actúa → aprende**.

## Estado actual

**El frontend está construido, pulido y verificado** (Next.js + Tailwind v4,
sistema liquid glass propio). Corre con `pnpm dev` en localhost:3000. Repo:
`github.com/NeuralKaizen/supplychain-tradeway` (privado), rama `main` al día.

Lo que existe y funciona:

- **Sala** (`/`): piso isométrico con 5 estaciones de la máquina de estados,
  fichas de embarque en su estación de bloqueo, consola flotante en vista
  dividida (Terminal con toggle `</>` | Pendientes con acciones), columna
  derecha con brief "EMBARQUE EN FOCO" + panel de Memoria (superficie tintada
  azul-violeta: la regla visual es blanco=dato, tintado=IA).
- **Análisis** (`/analisis`): KPIs, embarques por fase, duración por etapa vs
  benchmark, y los 2 cuellos de botella del Analista con evidencia y cifras.
- **Expediente** (`/operacion/[id]`): resumen, línea de tiempo completa,
  hallazgos y documentos. Las 3 históricas EUDR (EXP-2244/2261/2277) tienen
  historia completa donde el patrón emerge de las fechas, no está escrito.
- **⌘K**: paleta global (operaciones, documentos, vistas, ruta a Memoria).
- **Citas navegables**: Memoria, Análisis y Pendientes enlazan al expediente.
- Todo alimentado por fixtures (`src/lib/fixtures/`) a través de hooks/lookups
  con el mismo contrato que tendrá el backend.

Verificación visual: sin extensión de Chrome, se hace con
`google-chrome-stable --headless --timeout=8000 --screenshot=x.png http://localhost:3000`
y leyendo el PNG. Hay atajo `/#k` para abrir la paleta en capturas.

## LO PRIMERO DE LA PRÓXIMA SESIÓN: revisar el stack del backend

El usuario pausó el backend porque el asistente eligió **Neon + Drizzle** sin
consultarle. Hay un commit aislado (`d2d59d0`) con la capa completa pero NADA
aprovisionado — es fácil de cambiar o revertir. La sesión debe empezar por
explicarle las opciones y dejar que decida:

- **Lo hecho**: esquema Drizzle en `src/db/schema.ts` (11 tablas espejo del
  spec §7, incluye `memoria_chunk` con vector(1536)+HNSW y `conclusion`),
  cliente lazy en `src/db/index.ts`, y `pnpm db:setup` (ext → push → seed
  desde fixtures, idempotente).
- **Por qué Neon**: Postgres del marketplace de Vercel, aprovisiona e inyecta
  env vars solo, soporta pgvector. Alternativa razonable: Supabase.
- **Por qué Drizzle**: esquema en TS, tipos automáticos, `drizzle-kit push`
  sin SQL. Alternativas: Prisma o SQL crudo.
- **Pendiente si se aprueba**: el usuario debe aceptar términos de Neon en
  https://vercel.com/neuralkaizens-projects/~/integrations/accept-terms/neon?source=cli
  → luego `vercel integration add neon` → `vercel env pull .env.local --yes`
  → `pnpm db:setup`. El proyecto ya está vinculado en Vercel
  (`neuralkaizens-projects/supplychain-tradeway`).

## Plan del backend acordado (fases, cada una deja la app funcionando)

1. **Base de datos** — esquema + siembra (hecho en código, falta aprovisionar).
2. **API sobre la base** — `/api/sala`, expediente y análisis dejan de leer
   fixtures; los componentes no cambian (el contrato ya existe).
3. **Agentes** — AI SDK vía AI Gateway. Primero el chat de Memoria
   respondiendo de verdad (mayor retorno demo/esfuerzo), luego la cascada con
   el orquestador (máquina de estados en código + supervisor de excepciones).

## Otros pendientes

- **SSE aparcado** (tarea #6): el servidor emite bien (verificado con curl),
  el navegador no aplica los mensajes; se probó Content-Encoding sin éxito.
  La app NO depende de esto: carga con estado completo y el stream solo corre
  tras "Reproducir cascada". Retomar cuando haya tiempo.
- **Desplegar a Vercel** (importar el repo; la raíz es el proyecto).
- **Datos sintéticos a escala** (spec §11): generador de los 214 embarques con
  los 2 patrones sembrados (EUDR tardío; inconsistencias ↔ aforo físico).
- **Diseño de personajes de los agentes** en la sala: el usuario lo dejó
  explícitamente "para más adelante".
- **Modo ensayo** completo (spec §10) — la tabla `corrida` ya lo contempla.

## Cómo trabajar con este usuario

- **Consultarle las decisiones de stack/proveedor ANTES de implementarlas.**
  Es la corrección más reciente y más importante.
- Construir producto, no "demo show": desconfía de trabajo invisible; prioriza
  superficies que se ven y se usan.
- Iterar UI contra capturas headless y mostrar lo verificado, no lo supuesto.
- Commits en español, descriptivos, uno por hito. Escribe en español.
- El estilo visual manda: glassmorfismo/liquid glass guiado por
  `inspo/spacialagents.jpeg`; los tokens viven en `src/app/globals.css`.
