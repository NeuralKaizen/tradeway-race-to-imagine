# Trabajo conjunto

Carpeta de **contexto compartido del equipo**. Aquí vive todo lo que una persona —o el
agente de una persona— necesita leer para entender en qué estado está el proyecto y qué
puede o no puede hacer hoy.

Está en el repositorio a propósito: viaja con el código, se versiona con él y todos los
que clonan lo tienen. No es documentación de producto (eso vive en `docs/`), es
**coordinación entre quienes están construyendo en paralelo**.

## Si acabas de llegar

Lee, en este orden:

1. **[`pivot-a-importaciones.md`](pivot-a-importaciones.md)** — el contexto vigente del
   proyecto: hacia dónde vamos, qué está decidido, qué sigue en diseño abierto y qué
   reglas aplican mientras tanto. **Es de lectura obligatoria antes de tocar nada.**

Y ten presente que `docs/superpowers/specs/2026-07-26-tradeway-design.md` describe el
producto **anterior** (exportaciones). Sirve como historia, no como instrucción.

## Cómo usar esta carpeta

- **Antes de empezar una tarea**, revisa que lo que vas a construir no esté en la lista
  de "en diseño abierto". Si lo está, pregunta antes de construir.
- **Cuando cierre una decisión importante**, actualiza el documento de contexto en el
  mismo commit en que la implementas. Un documento desactualizado es peor que ninguno,
  porque la gente le cree.
- **Cuando algo quede a medias o bloqueado**, escríbelo aquí en vez de dejarlo en la
  cabeza de quien lo vivió. El objetivo de esta carpeta es que nadie tenga que
  reconstruir contexto preguntando.
- **Los specs cerrados van a `docs/superpowers/specs/`**, no aquí. Aquí va el estado y
  la coordinación; allá va el diseño aprobado.

## Convenciones del repositorio

- Se escribe en **español**, incluidos los mensajes de commit.
- Commits descriptivos, uno por hito.
- Las decisiones de stack, proveedor o infraestructura **se consultan antes de
  implementarlas**, no después.
- Si dices que algo funciona, muestra la evidencia de que lo corriste.
