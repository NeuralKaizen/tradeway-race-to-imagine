"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ORGANIZACION } from "@/lib/fixtures/organizacion";

const NAV = [
  { href: "/", label: "Sala" },
  { href: "/analisis", label: "Análisis" },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="h-13 shrink-0 z-30 flex items-center gap-5 px-5 glass-panel !border-r-0 border-b border-black/5">
      <div className="flex items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-[#2f7cf6] to-[#6d5ef0] text-white text-[13px] font-bold shadow-[0_4px_10px_-2px_rgba(47,124,246,.5)]">
          ◆
        </span>
        <span className="text-[13px] font-bold tracking-[0.12em] text-ink">
          TRADEWAY
        </span>
      </div>

      {/* navegación principal */}
      <nav className="glass-soft flex items-center gap-0.5 rounded-xl p-1">
        {NAV.map(({ href, label }) => {
          const active = href === "/" ? pathname === "/" || pathname.startsWith("/operacion") : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`rounded-lg px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-200 ${
                active
                  ? "bg-white text-accent shadow-[0_3px_10px_-2px_rgba(47,124,246,.35)]"
                  : "text-mut hover:text-ink-2"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={() => window.dispatchEvent(new CustomEvent("cmdk:open"))}
        className="glass-soft mx-auto flex h-8.5 w-full max-w-120 cursor-pointer items-center gap-2 rounded-xl px-4 text-[13px] text-mut transition-all hover:!bg-white/80"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Buscar embarque, documento o preguntar a la memoria…
        <kbd className="ml-auto rounded-md border border-black/8 bg-white/70 px-1.5 py-0.5 text-[10px] font-medium text-mut">
          ⌘K
        </kbd>
      </button>

      <div className="flex items-center gap-2.5 text-[13px] text-ink-2">
        <span className="grid size-6.5 place-items-center rounded-lg bg-[#0f766e] text-[10px] font-bold text-white">
          {ORGANIZACION.sigla}
        </span>
        <span className="font-medium">{ORGANIZACION.nombre}</span>
      </div>
    </header>
  );
}
