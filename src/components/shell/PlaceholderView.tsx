export function PlaceholderView({ titulo, nota }: { titulo: string; nota: string }) {
  return (
    <main className="relative flex flex-1 items-center justify-center">
      <div className="glass glass-sheen relative flex max-w-sm flex-col items-center gap-2 rounded-3xl px-10 py-12 text-center">
        <h1 className="text-[15px] font-semibold text-ink">{titulo}</h1>
        <p className="text-[12.5px] leading-relaxed text-mut">{nota}</p>
      </div>
    </main>
  );
}
