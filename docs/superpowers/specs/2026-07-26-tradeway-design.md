# Tradeway — Diseño

**Fecha:** 26 de julio de 2026
**Estado:** aprobado para planeación
**Contexto:** demo para hackathon, tres días de construcción con varias sesiones en paralelo

---

## 1. Resumen

Tradeway es una plataforma B2B que automatiza la validación y el seguimiento continuo de
operaciones de exportación mediante una suite de microagentes de IA, y que acumula el
conocimiento de la empresa cliente en una memoria de tres capas sobre la cual esos agentes
razonan.

Esta fase entrega una instalación completa y funcional para **una sola empresa** —
Exportaciones Andinas S.A.S., ficticia — con datos sintéticos representativos del sector
exportador colombiano.

---

## 2. El problema

Las exportadoras colombianas manejan validación documental, aduanas, tracking, compliance
por país destino y coordinación logística de forma fragmentada y manual. El resultado:
demoras, errores y, sobre todo, ninguna visibilidad sobre dónde se atasca la operación de
forma repetida.

El síntoma que Tradeway ataca no es "falta automatización". Es que **nadie sabe cuál es su
cuello de botella real**, porque el conocimiento vive en correos, en carpetas y en la cabeza
del coordinador que lleva ocho años en el cargo.

---

## 3. Qué es Tradeway

Tres cosas, en este orden:

1. **Un equipo de agentes** que revisa cada embarque sin que nadie se lo pida.
2. **Un expediente vivo** de cada operación: quién hizo qué y cuándo, apto para auditoría.
3. **Una memoria de la empresa** que aprende de su propio histórico y propone mejoras de
   proceso con cifras.

El foso defensible es el tercero. Los dos primeros se copian; el conocimiento acumulado de
un cliente específico, no.

---

## 4. La narrativa de la demo

**Detecta → Actúa → Aprende.** Todo el producto se diseña para llegar a estos tres momentos.

| Acto | Qué ve el jurado | Qué demuestra |
|---|---|---|
| **1 · Detecta** | Entra una operación. La sala se enciende, los agentes se pasan el caso, la terminal corre en vivo. | La suite de microagentes existe y coopera |
| **2 · Actúa** | Normativa encuentra el bloqueo del EUDR. Aparece en Problemas. Logística propone mover el zarpe y espera aprobación. | No es un chatbot: opera |
| **3 · Aprende** | Se le pregunta a la Memoria por qué pasa siempre. Responde con el patrón histórico, lo cuantifica y ofrece crear la regla que lo evita. | El foso: la empresa acumula su propio cerebro |

**Cómo arranca el acto 1.** El presentador arrastra al lienzo la factura comercial del
escenario —un PDF de verdad, de una carpeta que va con el repositorio— y eso dispara la
cascada. Es el disparador más visceral disponible y no exige subir documentos arbitrarios.

El arrastre es el disparador **en todos los modos** (§10): en `vivo` dispara la cascada real
y la extracción corre sobre el archivo; en `ensayo` y `mixto` dispara la reproducción grabada
de ese mismo escenario. En pantalla es idéntico; lo que cambia es qué corre por debajo.

---

## 5. Interfaz

Validada con mockups durante el brainstorming.

- **Mockup aprobado, navegable:** `docs/design/tradeway-mockup.html` — ábrelo en el navegador.
  Las tres pestañas de la consola y el botón `</>` funcionan. Es la referencia de
  implementación, no una ilustración.
- **Referencia de estilo:** `inspo/spacialagents.jpeg`.

### Estructura

- **Barra superior** — sello de la empresa, buscador `⌘K`.
- **Rail de iconos** (66 px) — dos superficies: **Sala** (monitoreo: qué pasa ahora y dónde
  está atascado) y **Análisis** (planeación: panorama general, duración por etapa, cuellos
  de botella del Analista). La **Memoria no es una vista**: es una capa transversal — el
  panel de la Sala, el `⌘K` desde cualquier parte y las citas dentro de Análisis. Los
  documentos viven colgados de su operación (expediente y Actividad), sin vista propia.
  El detalle de una operación histórica vive en la ruta `/operacion/[id]` (el expediente),
  que es donde aterrizan las citas de la Memoria y los "ver los N casos".
- **Columna de operaciones** (230 px) — lista de embarques activos con su semáforo.
- **Lienzo** — la sala isométrica ocupa toda la sección. No es un panel en una grilla: es el
  fondo sobre el que flotan los demás.
- **Tarjetas flotantes** sobre el lienzo, con 18 px de aire, esquinas de 14 px y sombra:
  - **Consola** (abajo, 226 px de alto) con tres pestañas.
  - **Memoria** (derecha, 334 px) — el chat del second brain.

### La sala es el proceso, no decoración

El piso isométrico representa el flujo de exportación con cinco estaciones: **Recepción →
Validación documental → Normativa destino → Aduana · DIAN → Embarque y tránsito**. Cada
embarque es una ficha que se mueve de estación en estación; el agente responsable está de
pie en la suya. La estación bloqueada se resalta en rojo.

Responde de un vistazo la pregunta que más importa: *¿dónde está atascado cada contenedor?*

### Las tres pestañas de la consola

| Pestaña | Qué muestra | Responde a |
|---|---|---|
| **Terminal** | Lo que ejecutan los agentes ahora, evento por evento | *¿Qué está haciendo el sistema?* |
| **Actividad** | El expediente completo del embarque: agentes, personas y entidades externas | *¿Qué le ha pasado a esta operación?* |
| **Problemas** | Lo abierto que exige una decisión, con sus botones de acción | *¿Qué me toca a mí?* |

**Terminal** conserva la estética de terminal —monoespaciada, densa, una línea por evento—
pero el contenido está en español llano. Cuatro columnas: hora · agente · qué hizo ·
resultado. Los estados son `listo · todo bien · revisar · bloquea · en espera · tu turno`.

Un botón `</>` alterna a la traza cruda con llamadas, latencias y confianza. Amigable por
defecto, motor a la vista bajo demanda.

**Actividad** es el expediente y la traza de auditoría. Cada evento lleva el color de quién
lo originó: verde azulado para personas, azul para agentes, ámbar para entidades externas,
punteado para lo que aún no ocurre. Los documentos cuelgan del evento que los trajo. Filtros:
`Todo · Personas · Agentes · Externos · Documentos`.

**Problemas** muestra cada hallazgo abierto con su agente de origen, la explicación en
lenguaje de negocio y las acciones disponibles.

### Lenguaje de los agentes

Los agentes se nombran por su puesto —**Documentos, Normativa, Aduana, Logística,
Recepción**— y hablan en primera persona en la pestaña Actividad. Se leen como miembros del
equipo, no como módulos de un sistema.

### Paleta

Fondo neutro claro (`#f4f4f6`), paneles blancos, bordes `#e6e6eb`, acento azul `#2f7cf6`.
Cada agente tiene color propio: Documentos `#3b82f6`, Normativa `#a855f7`, Aduana `#f97316`,
Logística `#22c55e`, Recepción `#eab308`.

---

## 6. Arquitectura de agentes

### El reparto

Cinco agentes operan sobre **un embarque a la vez**. Dos operan sobre **todo el histórico**.

| Agente | Recibe | Hace | Entrega |
|---|---|---|---|
| **Recepción** | Cualquier documento o correo entrante | Identifica a qué embarque pertenece y de qué tipo es. Si no existe el embarque, lo abre. | Documento clasificado y enrutado |
| **Documentos** | Los archivos de un embarque | Extrae campos, los normaliza al esquema y los contrasta entre sí y contra el maestro | Datos estructurados + inconsistencias |
| **Normativa** | Partida arancelaria, destino, incoterm y datos extraídos | Consulta las reglas de ese destino para esa partida y arma el checklist de requisitos | Requisitos cumplidos, faltantes y su fundamento |
| **Aduana** | El embarque validado | Prepara la declaración de exportación, verifica prerrequisitos y anticipa causales de rechazo | Estado del trámite y riesgos |
| **Logística** | El embarque y sus restricciones | Vigila cut-off, ETA y rolleos; replanifica cuando un bloqueo amenaza el zarpe | Una propuesta de cambio |
| **Memoria** | Todo evento que ocurre | Indexa y sirve contexto a los demás agentes y al chat | Contexto recuperado con sus fuentes |
| **Analista** | El histórico completo | Mide duración por etapa, encuentra patrones repetidos y los cuantifica | Cuellos de botella y reglas propuestas |

### Por qué son microagentes y no un monolito con cinco prompts

Cada uno tiene herramientas propias, su porción del conocimiento y un contrato de
entrada/salida explícito. **Normativa nunca lee un PDF crudo** — recibe datos ya extraídos.
**Logística nunca interpreta una norma** — recibe un bloqueo con su fecha límite.

Esa disciplina es lo que permite que sesiones distintas los construyan en paralelo sin
coordinarse más que por el contrato.

### Niveles de autonomía

Configurable por agente, y visible en la interfaz:

- **Observa** — Documentos y Normativa solo reportan. Nunca tocan nada.
- **Propone** — Logística y Aduana preparan la acción completa pero exigen visto bueno
  humano. Es el estado `tu turno` de la terminal.
- **Actúa** — Recepción clasifica y archiva sola: reversible y de bajo riesgo.

### La máquina de estados

Validada contra el proceso exportador colombiano real (ProColombia, DIAN, Legiscomex).
El camino crítico es lineal:

```
creada → alistamiento → en aduana (SAE → aforo → autorizada) → embarcada
       → en tránsito → en destino → cerrada
```

Dentro de `alistamiento` corren **tres checklists paralelos**, cada uno propiedad de un
agente:

| Checklist | Dueño | Completo cuando |
|---|---|---|
| Documental | Documentos | Docs requeridos presentes, extraídos y sin inconsistencias abiertas |
| Regulatorio | Normativa | Vistos buenos emitidos y requisitos del destino cumplidos |
| Logístico | Logística | Booking confirmado y transporte interno programado |

La transición `alistamiento → en aduana` exige los tres completos. Un embarque no está "en
documentación": está en alistamiento con dos checklists llenos y uno bloqueado — como lo
vive un coordinador real. En la sala, la ficha del embarque se ubica en la estación de su
**bloqueo actual**, no en una posición lineal.

La fase `en aduana` refleja el trámite DIAN real: se presenta la **SAE** (vigencia de un
mes, vía agencia de aduanas — obligatoria con FOB > USD 30.000), el sistema sortea la
**selectividad del aforo** (automático · documental · físico, este último con 1–2 días de
demora), y al zarpar la SAE se convierte en el **DEX**. Logística actúa desde el día uno
(booking) y vuelve a ser protagonista en tránsito (tracking, rolleos, ETA); Aduana opera
solo en su fase.

Los hallazgos se resuelven **a mano**: un humano marca el hallazgo como resuelto. Mejora
opcional (barata, reutiliza la clasificación de Recepción): si un documento entrante
coincide con un hallazgo abierto, se vincula y **propone** cerrarlo; el humano confirma.
El Analista corre **bajo demanda**, con un botón en la vista Análisis.

### Orquestación híbrida

El camino feliz corre en **código determinista**: cada transición de la máquina de estados
dispara a los agentes que corresponden. Por dentro cada agente es un ciclo de IA con sus
herramientas, pero quién corre y cuándo no lo decide un modelo.

Un **supervisor con IA** entra solo cuando algo sale del guion: un documento que Recepción no
logra clasificar, una regla que no aplica al caso, un conflicto entre dos agentes, una
extracción con confianza por debajo del umbral. El supervisor decide qué hacer y deja escrito
su razonamiento.

En la demo la excepción se provoca a propósito y se muestra al supervisor razonando, sin
apostar la presentación entera a que un modelo tome la ruta correcta.

### Integraciones externas

**Todo lo externo va simulado.** DIAN, VUCE, ICA y navieras se representan con un servicio
propio que responde como responderían ellos, incluidas sus demoras y sus rechazos. En el
pitch se dice tal cual: las integraciones son el trabajo de implementación, no el producto.

---

## 7. Modelo de datos

Instalación de **una sola empresa**. Sin `tenant_id`, sin Row Level Security. Cada cliente
recibe su propia instancia, lo cual además es mejor argumento de venta frente a una
exportadora conservadora que compartir base con otros.

```
organizacion (una sola fila)
  └── usuario
  └── contraparte        comprador · naviera · agente de aduana · finca proveedora
  └── regla              compliance por destino+partida, y reglas propias del cliente
  └── operacion ─────┬── documento     archivo + extracción estructurada
       (el embarque) ├── requisito     ítem de checklist (documental·regulatorio·logístico)
                     ├── evento        quién hizo qué y cuándo
                     ├── hallazgo      problema detectado, severidad, estado
                     ├── accion        propuesta de un agente, con su aprobación
                     └── corrida       traza de ejecución de cada agente
```

`organizacion` guarda NIT, productos que exporta, corredores habituales y contrapartes
frecuentes. No existe por multi-tenancy: existe porque los agentes necesitan saber a quién
sirven. Normativa evalúa distinto si la empresa exporta café verde o flores.

### `evento` hace triple trabajo

Alimenta la pestaña Actividad, **es** la traza de auditoría y es lo que la Memoria indexa.
Una sola tabla, tres usos, nada que sincronizar después.

Campos: `operacion_id`, `actor_tipo` (`persona | agente | externo | sistema`), `actor_id`,
`tipo`, `descripcion`, `payload` (JSON), `documento_id` (opcional), `ocurrido_en`.

### `corrida` habilita el modo ensayo

Cada paso de cada agente queda escrito con sus entradas, salidas, latencia, confianza y
costo. Eso alimenta la vista `</>` de la terminal **y** permite reproducir una ejecución
completa después.

---

## 8. La memoria en tres capas

Vectorizar documentos y preguntarles es lo que hará media hackathon. La diferencia está en
que la memoria tenga tres capas y sepa cuál usar.

**1 · Estructurada.** La base operativa, consultable con SQL. Responde *"¿cuánto tarda en
promedio el certificado fitosanitario?"* — una agregación, no una búsqueda por parecido.

**2 · Semántica.** Índice vectorial (pgvector) sobre texto de documentos, correos y notas de
incidencias. Responde *"¿por qué se cayó el embarque a Rotterdam en marzo?"*.

**3 · Destilada.** Lo que el Analista dedujo y el cliente confirmó: *"Andinas pide el
fitosanitario cuatro días antes del zarpe y ese es su cuello de botella"*, *"el comprador de
Hamburgo siempre exige el certificado de origen apostillado"*. No son documentos ni filas:
son conclusiones, guardadas junto a la evidencia que las sostiene.

La tercera capa crece con el uso y es la que hace costoso cambiarse a la competencia.

### Enrutamiento de preguntas

El chat decide a qué capa ir según la pregunta: agregación → SQL; narrativa → vectores;
*"¿por qué me pasa esto?"* → destilada, con las otras dos como evidencia citada.

Toda respuesta cita sus fuentes con enlaces a la operación, el documento o la incidencia.

---

## 9. Stack y despliegue

- **Un solo repositorio en TypeScript.** Next.js con App Router.
- **Interfaz** — React, CSS propio siguiendo la paleta definida.
- **Agentes** — rutas de API con el AI SDK, modelos vía AI Gateway.
- **Base de datos** — Postgres con pgvector. Las tres capas de memoria viven ahí.
- **Eventos en vivo** — SSE desde el servidor hacia la sala y la terminal.
- **Despliegue** — Vercel, desde el repositorio.

Un lenguaje, un despliegue, y carpetas suficientemente separadas para que varias sesiones
trabajen sin pisarse.

---

## 10. Modo ensayo

Bandera que hace que los agentes, en vez de llamar al modelo, reproduzcan una corrida real
grabada antes: mismos tiempos, mismo streaming, mismos resultados. En pantalla es idéntico.

Cubre contra el wifi del evento, contra una llamada lenta, contra un límite de tasa y contra
la sorpresa. Además permite ensayar la presentación cuantas veces haga falta sin gastar
tokens.

**Tres modos:**

- `vivo` — todo llama al modelo.
- `ensayo` — todo reproduce.
- `mixto` — la cascada de agentes reproduce, el chat de la Memoria responde en vivo. Es el
  modo previsto para la presentación: lo predecible va grabado, lo que el jurado pregunte se
  responde de verdad.

**Escenarios con nombre**, seleccionables: *café a Hamburgo con bloqueo EUDR*, *flores a
Miami con rechazo de la FDA*, *banano sin incidentes*.

**Control de velocidad** — multiplicador para acelerar o frenar según el tiempo disponible.

Se diseña desde el principio, no al final: la tabla `corrida` ya guarda lo necesario, así que
grabar es leer esas filas y volver a emitirlas.

---

## 11. Datos sintéticos

**Exportaciones Andinas S.A.S.**, de Medellín. Exporta café verde (0901.11), flores frescas
(0603.11 / 0603.19) y banano (0803.90) a siete destinos: Hamburgo, Ámsterdam, Rotterdam,
Amberes, Miami, Nueva York y Yokohama.

En la base:

- **214 embarques** de los últimos 18 meses, con fechas reales por etapa.
- **6 operaciones activas**, las que aparecen en la sala.
- **~1.800 documentos**: facturas comerciales, packing lists, conocimientos de embarque,
  certificados de origen, fitosanitarios del ICA y declaraciones de exportación.
- **63 incidencias históricas con su resolución** — el alimento de la capa destilada.
- **Contrapartes**: 9 compradores, 4 navieras, 2 agentes de aduana, 11 fincas proveedoras.
- **Reglas de compliance** para tres corredores bien cubiertos: Unión Europea (EUDR,
  fitosanitario), Estados Unidos (FDA Prior Notice, FSVP) y Japón.

### El principio que no se negocia

**El hallazgo debe ser deducible de los datos, no estar escrito en ellos.** Si el histórico
dice "tu cuello de botella es el fitosanitario", el Analista no descubrió nada: lo leyó.

Sembrado sin anunciarse: entre los 214 embarques hay **cuatro a la Unión Europea donde el
polígono de la finca se solicitó con menos de cinco días de anticipación al zarpe**, y los
cuatro se retrasaron. El Analista lo encuentra midiendo. Eso es lo que hace creíble el
tercer acto.

Segundo patrón sembrado: los embarques con inconsistencias documentales tienen una tasa de
**aforo físico** notablemente mayor (como ocurre en la realidad). El simulador de la DIAN
sortea la selectividad con esa correlación dentro, y el Analista puede descubrirla.

---

## 12. Alcance

### Entra

- La interfaz completa descrita en §5, funcional.
- Los siete agentes de §6 con sus contratos y sus niveles de autonomía.
- Orquestación híbrida: máquina de estados en código + supervisor de excepciones.
- El modelo de datos de §7, sembrado con los datos sintéticos de §11.
- Las tres capas de memoria de §8, con enrutamiento de preguntas y citación de fuentes.
- Servicio simulado de entidades externas (DIAN, ICA, navieras).
- Modo ensayo con sus tres modos, escenarios y control de velocidad.
- Despliegue en Vercel.

### No entra

- Multi-empresa. Una instalación, una empresa.
- Integraciones reales con DIAN, VUCE, ICA o navieras.
- Autenticación real. Un usuario fijo, sin registro ni gestión de sesiones.
- Carga y extracción de documentos **arbitrarios** del usuario. Solo se aceptan los archivos
  del escenario, que sí son PDFs reales y sí se procesan de verdad al arrastrarlos.
- Aplicación móvil. La demo es de escritorio.
- Facturación, planes o cualquier cosa comercial dentro del producto.

---

## 13. División del trabajo en paralelo

Cuatro frentes que se tocan poco entre sí. El contrato entre ellos es el modelo de datos de
§7 y los contratos de agente de §6: **se congelan primero y no se cambian sin avisar.**

1. **Datos y simulación** — esquema, migraciones, generador de los 214 embarques, servicio de
   entidades externas simuladas.
2. **Agentes y orquestación** — los siete agentes, la máquina de estados, el supervisor, la
   escritura de `evento` y `corrida`.
3. **Interfaz** — el shell, la sala isométrica, la consola con sus tres pestañas, el panel de
   Memoria, el flujo SSE.
4. **Memoria y análisis** — las tres capas, el enrutamiento de preguntas, el Analista y la
   detección de cuellos de botella.

El frente 1 desbloquea a todos los demás, así que arranca primero y con prioridad.

---

## 14. Riesgos

| Riesgo | Mitigación |
|---|---|
| El wifi o el modelo fallan en escena | Modo ensayo desde el primer día |
| Las sesiones en paralelo divergen | Congelar esquema y contratos antes de repartir el trabajo |
| El Analista no encuentra el patrón | El patrón está sembrado en las fechas y es medible con SQL; el hallazgo se verifica antes de confiar en el modelo |
| La sala isométrica consume el tiempo de todo lo demás | Es la pieza más vistosa pero la menos funcional; si el tiempo aprieta, se congela en una versión estática y se invierte en la cascada y la memoria |
| Datos sintéticos que se sienten falsos | Fechas, pesos, partidas arancelarias y navieras coherentes con el comercio real colombiano; nombres de contrapartes verosímiles |
