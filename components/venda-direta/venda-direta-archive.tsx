"use client";

import { useState } from "react";
import { FileText, Image as ImageIcon, LayoutTemplate, Megaphone, Search, Tag } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { Container, Em, SectionTitle } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

type Kind = "Anúncios" | "Roteiros" | "Ofertas" | "Artes" | "Páginas";

const FILTERS: ("Todos" | Kind)[] = ["Todos", "Anúncios", "Roteiros", "Ofertas", "Artes", "Páginas"];

// TODO: trocar pelos itens reais do Arquivo (com imagem), quando houver
const ITEMS: { kind: Kind; tag: string; text: string; icon: LucideIcon }[] = [
  { kind: "Anúncios", tag: "Anúncio", text: "legenda · criativo", icon: Megaphone },
  { kind: "Roteiros", tag: "Roteiro", text: "gancho · oferta", icon: FileText },
  { kind: "Ofertas", tag: "Oferta", text: "promessa · provas", icon: Tag },
  { kind: "Artes", tag: "Arte", text: "feed · stories", icon: ImageIcon },
  { kind: "Páginas", tag: "Página", text: "modelo pronto", icon: LayoutTemplate },
];

// Bônus: o Arquivo do que Funciona, com filtro por tipo
export function VendaDiretaArchive() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos");
  const items = filter === "Todos" ? ITEMS : ITEMS.filter((i) => i.kind === filter);

  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Bônus"
            title={
              <>
                O Arquivo do que <Em>Funciona</Em>.
              </>
            }
            lead={
              <>
                Anúncios, roteiros, ofertas e artes que já venderam, organizados por
                nicho. Você pede e a agência adapta pro seu negócio.{" "}
                <b className="font-semibold text-white">Esta página saiu de uma delas.</b>
              </>
            }
          />
        </Reveal>

        <Reveal className="mt-12">
          <div className="rounded-[24px] border border-white/[0.08] bg-[#0d0d12] p-4 sm:p-6">
            <div role="group" aria-label="Filtrar o Arquivo" className="flex flex-wrap items-center gap-2">
              <Search aria-hidden className="mr-1 size-4 text-[#8f8fa0]" />
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-3 py-1.5 text-[13px] transition-colors",
                    filter === f
                      ? "border-[#8587ff] bg-[#4f4ebc]/25 text-white"
                      : "border-white/[0.08] text-[#9c9caa] hover:text-white",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>

            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {items.map(({ kind, tag, text, icon: Icon }) => (
                <li key={kind} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08080c]">
                  <div className="grid aspect-[4/5] place-items-center bg-[repeating-linear-gradient(135deg,#121219_0_10px,#0e0e14_10px_20px)]">
                    <Icon aria-hidden className="size-7 text-[#8587ff]/70" />
                  </div>
                  <div className="p-3.5 text-[12.5px]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a685ff]">{tag}</p>
                    <p className="mt-1 text-[#c9c9d4]">{text}</p>
                    <p className="mt-0.5 text-[#8f8fa0]">pedir ✓</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
