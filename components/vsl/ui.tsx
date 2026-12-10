import { cn } from "@/lib/utils";

// Peças visuais repetidas na /implementacao (seguem o HTML de referência).

// Botão lilás com texto escuro, usado em todos os CTAs da página.
export const ctaClass =
  "inline-flex cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#8587ff] px-7 py-4 text-center text-base font-semibold text-[#0a0a0f] shadow-[0_10px_40px_rgba(133,135,255,0.28)] transition-all duration-150 hover:-translate-y-px hover:shadow-[0_14px_50px_rgba(133,135,255,0.4)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8587ff]/40";

export const cardClass =
  "rounded-[20px] border border-white/[0.08] bg-gradient-to-b from-[#101015] to-[#0b0b0f]";

// Destaque em itálico serifado (IvyMode no projeto, Instrument Serif de fallback).
export function Em({ children }: { children: React.ReactNode }) {
  return (
    <em className="font-heading text-[1.04em] font-normal italic tracking-normal text-[#a685ff]">
      {children}
    </em>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8f8fa0]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-[56rem] text-balance text-[2rem] font-black leading-[1.08] tracking-[-0.025em] sm:text-[2.875rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 max-w-[44rem] text-base font-light leading-relaxed text-[#b9b9c6] sm:text-lg">
          {lead}
        </p>
      )}
    </div>
  );
}

export function Micro({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("text-[13px] tracking-[0.02em] text-[#9c9caa]", className)}>{children}</p>;
}

export const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("relative mx-auto w-full max-w-[1180px] px-5 sm:px-7", className)}>{children}</div>
);
