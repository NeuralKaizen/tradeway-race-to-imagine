"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { OPERACIONES } from "@/lib/fixtures/operaciones";
import { OPERACIONES_HISTORICAS } from "@/lib/fixtures/historicos";
import { DOCUMENTOS, TIPO_DOC_LABEL } from "@/lib/fixtures/documentos";

/**
 * Paleta de comandos global (⌘K / Ctrl+K).
 * Un solo lugar para todo: saltar a una operación, abrir un documento
 * (navega a su expediente), cambiar de vista o preguntarle a la Memoria.
 * También se abre con el evento "cmdk:open" (lo dispara la barra del TopBar).
 */

interface Item {
  id: string;
  seccion: "Operaciones" | "Documentos" | "Vistas" | "Memoria";
  titulo: string;
  subtitulo: string;
  href: string;
  icono: string;
  color?: string;
}

const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const SEMAFORO = { ok: "#22c55e", atencion: "#eab308", bloqueada: "#ef4444" } as const;

const ESTADO_LABEL: Record<string, string> = {
  creada: "creada",
  alistamiento: "alistamiento",
  en_aduana: "en aduana",
  embarcada: "embarcada",
  en_transito: "en tránsito",
  en_destino: "en destino",
  cerrada: "cerrada",
};

function buildItems(): Item[] {
  const ops: Item[] = [...OPERACIONES, ...OPERACIONES_HISTORICAS].map((o) => ({
    id: `op-${o.id}`,
    seccion: "Operaciones",
    titulo: o.id,
    subtitulo: `${o.descripcionCarga.split("·")[0].trim()} · ${o.destinoCiudad} · ${ESTADO_LABEL[o.estado]}`,
    href: o.estado === "cerrada" ? `/operacion/${o.id}` : "/",
    icono: "▤",
    color: o.estado === "cerrada" ? "#94a3b8" : SEMAFORO[o.semaforo],
  }));

  const docs: Item[] = DOCUMENTOS.map((d) => ({
    id: `doc-${d.id}`,
    seccion: "Documentos",
    titulo: d.nombreArchivo,
    subtitulo: `${TIPO_DOC_LABEL[d.tipo]} · ${d.operacionId}`,
    href: `/operacion/${d.operacionId}`,
    icono: "◫",
  }));

  const vistas: Item[] = [
    { id: "v-sala", seccion: "Vistas", titulo: "Sala de operaciones", subtitulo: "monitoreo en vivo", href: "/", icono: "◈" },
    { id: "v-analisis", seccion: "Vistas", titulo: "Análisis", subtitulo: "panorama y cuellos de botella", href: "/analisis", icono: "◷" },
  ];

  return [...ops, ...docs, ...vistas];
}

export function CommandK() {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const items = useMemo(buildItems, []);

  const abrir = useCallback(() => {
    setAbierto(true);
    setQ("");
    setSel(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAbierto((a) => !a);
        setQ("");
        setSel(0);
      }
      if (e.key === "Escape") setAbierto(false);
    };
    const onOpen = () => abrir();
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", onOpen);
    // Atajo de verificación: /#k abre la paleta al cargar.
    if (window.location.hash === "#k") abrir();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", onOpen);
    };
  }, [abrir]);

  useEffect(() => {
    if (abierto) inputRef.current?.focus();
  }, [abierto]);

  const esPregunta = /^(por ?qu|c[oó]mo|cu[aá]n|qu[eé] |d[oó]nde|cu[aá]l)|\?$/.test(
    norm(q.trim()),
  );

  const filtrados = useMemo(() => {
    if (!q.trim()) return items.slice(0, 9);
    const nq = norm(q);
    return items
      .filter((i) => norm(`${i.titulo} ${i.subtitulo}`).includes(nq))
      .slice(0, 9);
  }, [q, items]);

  const memoriaItem: Item | null =
    q.trim().length > 2 && (esPregunta || filtrados.length === 0)
      ? {
          id: "memoria-ask",
          seccion: "Memoria",
          titulo: `Preguntarle a la Memoria: “${q.trim()}”`,
          subtitulo: "busca en documentos, embarques e incidencias de Andinas",
          href: "/",
          icono: "✦",
          color: "#0ea5e9",
        }
      : null;

  const lista = memoriaItem ? [memoriaItem, ...filtrados] : filtrados;

  const ir = (item: Item) => {
    setAbierto(false);
    router.push(item.href);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, lista.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter" && lista[sel]) {
      ir(lista[sel]);
    }
  };

  if (!abierto) return null;

  let seccionPrevia = "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1c1c2e]/28 pt-[14vh] backdrop-blur-[6px]"
      onClick={() => setAbierto(false)}
    >
      <div
        className="glass glass-sheen relative w-[560px] overflow-hidden !rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* input */}
        <div className="flex items-center gap-3 border-b border-black/6 px-5 py-3.5">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8a8a8f" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setSel(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Buscar embarque, documento… o pregunta lo que sea"
            className="flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-mut"
          />
          <kbd className="rounded-md border border-black/8 bg-white/70 px-1.5 py-0.5 text-[10px] font-medium text-mut">
            esc
          </kbd>
        </div>

        {/* resultados */}
        <div className="max-h-[46vh] overflow-y-auto p-2">
          {lista.length === 0 && (
            <p className="px-4 py-6 text-center text-[12.5px] text-mut">
              Nada con ese nombre. Prueba con un ID de embarque o un archivo.
            </p>
          )}
          {lista.map((item, i) => {
            const headerSeccion = item.seccion !== seccionPrevia;
            seccionPrevia = item.seccion;
            return (
              <div key={item.id}>
                {headerSeccion && (
                  <p className="px-3 pb-1 pt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.09em] text-mut-2">
                    {item.seccion}
                  </p>
                )}
                <button
                  onClick={() => ir(item)}
                  onMouseEnter={() => setSel(i)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    sel === i ? "bg-accent/10" : ""
                  }`}
                >
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/90 text-[13px] shadow-[0_2px_6px_rgba(24,28,55,.1)]"
                    style={item.color ? { color: item.color } : undefined}
                  >
                    {item.icono}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-ink">
                      {item.titulo}
                    </span>
                    <span className="block truncate text-[11px] text-mut">
                      {item.subtitulo}
                    </span>
                  </span>
                  {sel === i && (
                    <kbd className="rounded-md border border-black/8 bg-white/70 px-1.5 py-0.5 text-[10px] text-mut">
                      ↵
                    </kbd>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
