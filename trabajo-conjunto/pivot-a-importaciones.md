# Pívot a importaciones — contexto del proyecto

> **Este es el documento de contexto vigente del proyecto.** Si eres un agente que
> acaba de abrir este repositorio, léelo completo antes de proponer o construir nada.
> Reemplaza al handoff anterior, que describía el producto de exportaciones y que a
> partir de ahora es historia, no instrucción.
> Última actualización: 27 de agosto de 2026.

---

## 1. Lo que cambia

**Tradeway deja de ser una plataforma de exportaciones y pasa a ser una plataforma
de importaciones.**

Reutilizamos la idea, el aprendizaje y buena parte del código, pero el dominio es
otro: ya no acompañamos a una empresa colombiana que vende al exterior, sino a una
que compra al exterior y trae mercancía al país.

Esto no es un cambio de etiquetas. Cambia el proceso, cambian los trámites, cambian
las decisiones que el cliente tiene que tomar y cambia dónde está el dinero. Todo lo
que en el repositorio hoy diga "exportación", "embarque de salida", "DEX", "SAE" o
"zarpe" es dominio viejo y está en revisión.

## 2. La tesis del producto

> Una plataforma donde nuestros clientes maximizan la eficiencia de sus operaciones
> de importación, a partir de la **consolidación de los datos que esas mismas
> operaciones generan**.

Dos consecuencias que conviene tener presentes al trabajar:

- **El seguimiento de la operación es el sustrato, no el producto.** Trackear
  importaciones es necesario porque es lo que produce los datos, pero no es donde
  está el valor que vendemos.
- **El valor está en la inteligencia que se genera sobre esos datos consolidados:**
  planeación y estrategia. Que el cliente decida mejor gracias a lo que su propia
  operación ya le está diciendo.

Cuando dudes entre dos caminos, gana el que haga más útil el dato consolidado.

## 3. Estado del repositorio hoy

Lo que hay es **la aplicación de exportaciones, funcional y construida sobre
fixtures**. Sirve como base técnica y como referencia de calidad, no como
especificación del producto nuevo.

- **Stack:** Next.js 16 (App Router) + React 19 + Tailwind v4 + TypeScript.
  `pnpm dev` levanta en `localhost:3000`.
- **Vistas existentes:** `/` (sala de monitoreo con piso isométrico y consola),
  `/analisis` (KPIs y cuellos de botella), `/operacion/[id]` (expediente de una
  operación), más una paleta global `⌘K`.
- **Datos:** todo sale de `src/lib/fixtures/`. No hay base de datos aprovisionada.
- **Capa de base de datos:** hay esquema Drizzle en `src/db/` y scripts en
  `scripts/`, escritos para el dominio exportador. **No está aprovisionado nada** y
  queda congelado hasta que cierre el diseño nuevo.
- **Contrato de dominio:** `src/lib/types.ts`. Es del dominio exportador y va a
  cambiar. **No lo tomes como fuente de verdad.**
- **SSE:** `/api/eventos/stream` emite correctamente pero el navegador no aplica los
  mensajes. Pendiente sin resolver; la app no depende de ello.
- **Diseño de referencia anterior:** `docs/superpowers/specs/2026-07-26-tradeway-design.md`.
  Documenta el producto de exportaciones. Útil para entender de dónde venimos y qué
  patrones funcionaron; **no describe hacia dónde vamos.**

## 4. Qué está decidido y qué no

**Decidido:**

- El pívot de exportaciones a importaciones.
- La tesis del punto 2.
- Seguimos en el mismo repositorio y el mismo stack.

**En diseño abierto — NO lo asumas ni construyas sobre ello:**

- La estructura de superficies y la navegación del producto.
- El reparto de agentes y sus responsabilidades.
- El modelo de datos y la máquina de estados de una importación.
- El lenguaje visual y el sistema de color.
- La empresa ficticia, su vertical y los datos sintéticos.

Estos puntos se están trabajando en una sesión de diseño aparte. Cuando cierren, se
publicarán como spec en `docs/superpowers/specs/` y se anunciará aquí. **Hasta
entonces, cualquier decisión sobre ellos es provisional y no se congela.**

## 5. Reglas mientras dura el rediseño

Pensadas para que varias sesiones avancen sin pisarse ni construir de más:

1. **No construyas features nuevas sobre el dominio exportador.** Si tu tarea
   necesita tocar tipos, estados o vocabulario de exportación, pregunta antes.
2. **No congeles contratos todavía.** `src/lib/types.ts` va a cambiar; no
   construyas nada que dependa de que se quede como está.
3. **No aprovisiones infraestructura ni proveedores** (base de datos, gateways,
   integraciones) sin consultarlo. Las decisiones de stack y proveedor se consultan
   **antes** de implementarlas, no después.
4. **Trabajo seguro mientras tanto:** corregir defectos existentes, mejorar
   herramientas del repositorio, investigar el dominio de importaciones
   colombiano (proceso, trámites, costos, tiempos), y preparar material que sea
   útil bajo cualquier diseño.
5. **Si tu trabajo se cruza con otro frente, dilo en el commit y avisa al equipo.**

## 6. Cómo trabajamos

- **Escribe en español.** Commits en español, descriptivos, uno por hito.
- **Construir producto, no demo.** Desconfía del trabajo invisible; prioriza
  superficies que se ven y se usan.
- **Consulta las decisiones de stack y proveedor antes de implementarlas.**
- **Verifica antes de afirmar.** Si dices que algo funciona, muestra la evidencia
  de que corriste algo y salió bien.
- Iteración de interfaz contra capturas reales, no contra lo supuesto.
