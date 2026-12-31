import { cn } from "@/lib/utils";

// Marca da campanha da venda direta (domínio agenciaporcomando.com.br).
// Um balão de mensagem de voz (o "áudio de distância" da página) e o nome na
// mesma mistura dos títulos: sans pesada + itálico serifado. Cores chapadas,
// em HTML: nítido em qualquer tela e sem peso de imagem.
export const BRAND_NAME = "Agência Por Comando";

// alturas das barras da onda de áudio (proporção da altura do balão)
const WAVE = [0.35, 0.7, 1, 0.55, 0.85, 0.4];

export function AgenciaPorComandoLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={BRAND_NAME}
      className={cn("inline-flex items-center gap-2.5 whitespace-nowrap", className)}
    >
      <span aria-hidden className="grid h-8 w-11 shrink-0 place-items-center rounded-[12px] rounded-bl-[3px] bg-[#8587ff]">
        <span className="flex h-3.5 items-center gap-[3px]">
          {WAVE.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-[#0a0a0f]" style={{ height: `${h * 100}%` }} />
          ))}
        </span>
      </span>
      <span aria-hidden className="text-[17px] font-black leading-none tracking-[-0.02em] text-white">
        agência{" "}
        <span className="font-heading text-[21px] font-normal italic tracking-normal text-[#a685ff]">por comando</span>
      </span>
    </span>
  );
}
