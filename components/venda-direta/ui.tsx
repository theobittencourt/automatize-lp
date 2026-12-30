import { ArrowUpRight, Check, ShieldCheck, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { ctaClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

// Peças repetidas na /venda-direta. O resto do visual vem de components/vsl.

// Checkout da Hubla. O CheckoutProvider leva junto os parâmetros da página
// (utm_source etc.) para a venda ficar atribuída ao anúncio.
export const CHECKOUT_URL = "https://pay.hub.la/7drumR6hhFCf8fbuMw34";

export const CTA_LABEL = "Quero a minha agência";

// O botão de compra (vai para o checkout pelo CheckoutProvider da página)
export function BuyButton({ className }: { className?: string }) {
  return (
    <OpenLeadModalButton className={cn(ctaClass, className)}>
      {CTA_LABEL}
      <ArrowUpRight className="size-4 shrink-0" />
    </OpenLeadModalButton>
  );
}

const TRUST = [
  { icon: ShieldCheck, label: "Pagamento seguro" },
  { icon: Zap, label: "Acesso imediato" },
  { icon: Check, label: "7 dias de garantia" },
];

// Selos abaixo dos botões de compra
export function TrustRow({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#9c9caa]", className)}>
      {TRUST.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon aria-hidden className="size-3.5 text-[#00bb7f]" />
          {label}
        </li>
      ))}
    </ul>
  );
}

// Ícone quadrado lilás no topo dos cards
export function IconBadge({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl border border-[#8587ff]/30 bg-[#4f4ebc]/20 text-[#cfcfff]",
        className,
      )}
    >
      <Icon aria-hidden className="size-[18px]" />
    </span>
  );
}

// Etiqueta de status ("No ar", "Pronto"...). Verde quando já está entregue.
export function Status({ children, done = false }: { children: React.ReactNode; done?: boolean }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium",
        done ? "bg-[#00bb7f]/12 text-[#3ee0a8]" : "bg-[#8587ff]/12 text-[#b6b4ff]",
      )}
    >
      {children}
    </span>
  );
}

// Painel escuro que imita a tela da Automatize trabalhando (ilustrativo)
export function MockPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "rounded-2xl border border-white/[0.08] bg-[#08080c] p-4 text-[13px] text-[#c9c9d4] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

// Linha de um MockPanel: rótulo à esquerda, valor à direita
export function MockRow({ label, value, done }: { label: string; value: string; done?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-2.5 first:border-t-0 first:pt-0 last:pb-0">
      <span>{label}</span>
      {value === "✓" ? (
        <Check className="size-4 text-[#3ee0a8]" />
      ) : (
        <Status done={done}>{value}</Status>
      )}
    </div>
  );
}
