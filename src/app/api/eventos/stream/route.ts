import { GUION } from "@/lib/sim/escenario";

export const dynamic = "force-dynamic";

/**
 * Stream SSE de la sala. Hoy reemite el guion del escenario con sus pausas
 * (modo ensayo); cuando exista el orquestador real, emitirá lo que los
 * agentes vayan escribiendo. El contrato del mensaje es el mismo.
 */
export async function GET(request: Request) {
  const encoder = new TextEncoder();
  let cancelado = false;
  let heartbeat: ReturnType<typeof setInterval> | null = null;

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: unknown) => {
        if (cancelado) return;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      request.signal.addEventListener("abort", () => {
        cancelado = true;
        if (heartbeat) clearInterval(heartbeat);
        try {
          controller.close();
        } catch {
          /* ya cerrado */
        }
      });

      for (const paso of GUION) {
        await new Promise((r) => setTimeout(r, paso.delay));
        if (cancelado) return;
        for (const msg of paso.msgs) send(msg);
      }

      // Mantener viva la conexión: si el stream se cierra, EventSource
      // reconecta y la cascada se repetiría sola.
      heartbeat = setInterval(() => {
        if (cancelado) return;
        controller.enqueue(encoder.encode(`: latido\n\n`));
      }, 15000);
    },
    cancel() {
      cancelado = true;
      if (heartbeat) clearInterval(heartbeat);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      // Sin esto, Next comprime el stream con gzip y el compresor
      // bufferiza los eventos: al navegador no le llega nada.
      "Content-Encoding": "none",
      "X-Accel-Buffering": "no",
    },
  });
}
