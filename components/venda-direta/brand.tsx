import { Mic } from "lucide-react";

import { cn } from "@/lib/utils";

// Marca da campanha da venda direta (domínio agenciaporcomando.com.br).
// Recriada em HTML a partir da arte "Agência Por Comando · no WhatsApp":
// fica nítida em qualquer tela e não pesa como imagem.
export const BRAND_NAME = "Agência Por Comando";

export function AgenciaPorComandoLogo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label={BRAND_NAME} className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-[11px] border border-white/20 bg-gradient-to-br from-[#4f7dff] to-[#8587ff] shadow-[0_0_22px_rgba(79,125,255,0.45)]"
      >
        <Mic className="size-[18px] text-white" strokeWidth={2.4} />
      </span>
      <span aria-hidden className="flex flex-col gap-[3px] text-[13px] font-black uppercase leading-none tracking-[0.08em]">
        <span className="text-white">Agência</span>
        <span className="bg-gradient-to-r from-[#5b8cff] to-[#a685ff] bg-clip-text text-transparent">Por Comando</span>
      </span>
    </span>
  );
}
