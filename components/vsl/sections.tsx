import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/landing/reveal";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { VslGate } from "@/components/vsl/vsl-gate";
import { Container, SectionTitle, ctaClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

// Blocos que se repetem nas páginas de VSL (/implementacao e /agencias).
// Cada página passa só o texto.

// ---------------------------------------------------------------------------
// Barra superior lilás em movimento (decorativa; o texto fica no aria-label)

export function VslTopbar({ items }: { items: string[] }) {
  return (
    <div
      role="note"
      aria-label={items.join(". ")}
      className="overflow-hidden whitespace-nowrap border-b border-black/20 bg-[#8587ff] text-[#0a0a0f]"
    >
      <div aria-hidden className="flex w-max animate-ticker motion-reduce:animate-none">
        {/* grupos idênticos: a animação anda -50% e reinicia sem "salto" */}
        {Array.from({ length: 6 }).flatMap((_, g) =>
          items.map((item) => (
            <span
              key={`${g}-${item}`}
              className="flex items-center gap-11 py-2.5 pl-11 text-[11px] font-semibold uppercase tracking-[0.2em] sm:text-xs"
            >
              {item}
              <span className="text-[10px] opacity-60">✦</span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Header fixo. Links e botão levam ao conteúdo que só libera quando a VSL chega no tempo da trava,
// então ficam escondidos até lá.

export function VslHeader({
  nav,
  ctaShort,
  ctaLong,
}: {
  nav: { label: string; href: string }[];
  ctaShort: string;
  ctaLong: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#08080a]/70 backdrop-blur-[14px]">
      <Container className="flex h-[70px] items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-footer-trimmed.png" alt="Automatize" className="h-6 w-auto" />
        </Link>

        <VslGate>
          <nav className="hidden items-center gap-9 whitespace-nowrap text-sm text-[#9c9caa] lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </VslGate>

        <VslGate>
          <OpenLeadModalButton className="cursor-pointer rounded-[10px] bg-[#8587ff] px-4 py-2.5 text-[13px] font-semibold text-[#0a0a0f] transition-opacity hover:opacity-90 sm:px-5">
            <span className="sm:hidden">{ctaShort}</span>
            <span className="hidden sm:inline">{ctaLong}</span>
          </OpenLeadModalButton>
        </VslGate>
      </Container>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Para quem é / não é

export function VslFit({
  eyebrow,
  title,
  yesTitle = "É para você que",
  yes,
  no,
  note,
}: {
  eyebrow: string;
  title: React.ReactNode;
  yesTitle?: string;
  yes: string[];
  no: string[];
  note?: string;
}) {
  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          <Reveal>
            <article className="h-full rounded-[22px] border border-[#00bb7f]/25 bg-gradient-to-b from-[#00bb7f]/[0.08] to-[#0b0b0f] p-7 sm:p-9">
              <h3 className="mb-6 text-xl font-bold">{yesTitle}</h3>
              <ul className="flex flex-col gap-4">
                {yes.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[#c9c9d4]">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#00bb7f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full flex-col rounded-[22px] border border-white/[0.08] bg-gradient-to-b from-[#111116] to-[#0b0b0f] p-7 sm:p-9">
              <h3 className="mb-6 text-xl font-bold">Não é para você que</h3>
              <ul className="flex flex-col gap-4">
                {no.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[#9c9caa]">
                    <Minus aria-hidden className="mt-1 size-4 shrink-0 text-[#6f6f7e]" />
                    {item}
                  </li>
                ))}
              </ul>
              {note && (
                <p className="mt-auto border-t border-white/[0.08] pt-5 text-[13px] leading-relaxed text-[#8f8fa0] [ul+&]:mt-8">
                  {note}
                </p>
              )}
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FAQ: acordeão à esquerda (~60%) e CTA fixo à direita

export function VslFaq({
  eyebrow,
  title,
  items,
  asideTitle,
  asideText,
  asideCta,
}: {
  eyebrow: string;
  title: React.ReactNode;
  items: { q: string; a: string }[];
  asideTitle: string;
  asideText: string;
  asideCta: string;
}) {
  return (
    <section id="perguntas" className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle eyebrow={eyebrow} title={title} />
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
          <Reveal>
            <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-white/[0.08]">
              {items.map((item, i) => (
                <AccordionItem key={item.q} value={`item-${i}`} className="border-white/[0.08]">
                  <AccordionTrigger className="text-base hover:text-[#a685ff] sm:text-[17px]">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-[#a9a9b8]">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>

          <Reveal delay={0.08} className="lg:sticky lg:top-28">
            <aside className="rounded-[22px] border border-[#8587ff]/30 bg-gradient-to-b from-[#12122a] to-[#0b0b12] p-7">
              <h3 className="text-xl font-bold">{asideTitle}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#b3b3c0]">{asideText}</p>
              <OpenLeadModalButton className={cn(ctaClass, "mt-6 w-full py-3.5 text-[15px]")}>
                {asideCta}
                <ArrowRight className="size-4" />
              </OpenLeadModalButton>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

// ---------------------------------------------------------------------------
// CTA final (bloco roxo)

export function VslFinalCta({
  title,
  body,
  cta,
  micro,
}: {
  title: React.ReactNode;
  body: string;
  cta: string;
  micro: string;
}) {
  return (
    <section className="bg-[#08080a] pb-20 pt-4 sm:pb-[6.875rem]">
      <Container>
        <Reveal>
          <div
            className="rounded-[28px] border border-white/10 px-6 py-14 text-center shadow-[0_40px_120px_rgba(79,78,188,0.35)] sm:px-14 sm:py-20"
            style={{
              background:
                "radial-gradient(600px 300px at 50% 0%, rgba(166,133,255,.35), transparent 70%), linear-gradient(180deg, #4f4ebc, #5c5ccc)",
            }}
          >
            <h2 className="mx-auto max-w-[760px] text-balance text-[1.75rem] font-black leading-[1.1] tracking-[-0.02em] sm:text-[2.6rem]">
              {title}
            </h2>
            <p className="mx-auto mt-6 max-w-[620px] text-base font-light leading-relaxed text-white/85 sm:text-lg">
              {body}
            </p>
            <div className="mt-9 flex flex-col items-center gap-4">
              <OpenLeadModalButton className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#e8e7ff] px-7 py-4 text-base font-semibold text-[#14134a] shadow-[0_10px_40px_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-px sm:text-[17px]">
                {cta}
                <ArrowRight className="size-4 shrink-0" />
              </OpenLeadModalButton>
              <p className="text-[13px] text-white/75">{micro}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Itálico do CTA final: no fundo roxo vai em branco, não em lilás.
export function FinalEm({ children }: { children: React.ReactNode }) {
  return <em className="font-heading text-[1.04em] font-normal italic tracking-normal">{children}</em>;
}

// ---------------------------------------------------------------------------
// Rodapé com a nota legal

// TODO: Termos, Política, WhatsApp e Instagram ainda sem link (os HTMLs de referência usam "#")
const FOOTER_LINKS = ["Termos de Uso", "Política de Privacidade", "WhatsApp", "Instagram"];

export function VslFooter({ tagline, legal }: { tagline: string; legal: string }) {
  return (
    <footer className="border-t border-white/[0.06] bg-[#08080a] py-12">
      <Container className="flex flex-col items-center gap-5 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-footer-trimmed.png" alt="Automatize" className="h-7 w-auto" />
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#9c9caa]">
          <span>{tagline}</span>
          {FOOTER_LINKS.map((label) => (
            <a key={label} href="#" className="transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </div>
        <p className="max-w-[640px] text-[11.5px] leading-relaxed text-[#6f6f7e]">{legal}</p>
      </Container>
    </footer>
  );
}
