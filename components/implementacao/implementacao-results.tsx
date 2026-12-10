import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { Container, Em, SectionTitle } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

// Números do Docs da copy (o preview do Manus trazia outros; vale o Docs).
const SUMMARY = { invested: "R$65 mil", returned: "R$865 mil", roas: "13,20x" };

type Case = {
  name: string;
  city: string;
  roas: string;
  invested: string;
  returned: string;
  quote: string;
  // Queens e Devon vêm quadradas e com fundo (Drive: "Logo dos Clientes");
  // a Duzeca é PNG transparente, então ganha um fundo preto pra ficar no mesmo formato
  logo: string;
  transparent?: boolean;
};

const CASES: Case[] = [
  {
    name: "Queens Burger",
    city: "São Gonçalo (RJ)",
    roas: "20,42x",
    invested: "R$714,53",
    returned: "R$14.590,70",
    quote: "R$1 investido em anúncio virou R$20,42 em venda no cardápio.",
    logo: "/images/implementacao/logo-queens.jpg",
  },
  {
    name: "Duzeca Pizzaria",
    city: "Butiá (RS)",
    roas: "11,55x",
    invested: "R$1.289,79",
    returned: "R$14.899,17",
    quote: "Três unidades, mesma IA, mesmo cardápio.",
    logo: "/images/Logo dos Clientes/duzeca-pizzaria-e-especializad-removebg-preview-trimmed.png",
    transparent: true,
  },
  {
    name: "Devon Churrascaria",
    city: "Campos dos Goytacazes (RJ)",
    roas: "13,53x",
    invested: "R$965,81",
    returned: "R$13.067,41",
    quote: "Cardápio próprio rodando todos os dias, sem marketplace no meio.",
    logo: "/images/implementacao/logo-devon.jpg",
  },
];

// Seção 05 · prova de resultado
export function ImplementacaoResults() {
  return (
    <section
      id="resultados"
      className="border-t border-white/5 py-20 sm:py-[6.875rem]"
      style={{ background: "radial-gradient(800px 420px at 50% 0%, rgba(79,78,188,.22), transparent 65%), #0a0a0f" }}
    >
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Prova de resultado"
            title={
              <>
                Nos últimos meses, os restaurantes que rodam com a gente investiram
                mais de {SUMMARY.invested}. Voltaram <Em>{SUMMARY.returned} reais</Em>.
              </>
            }
            lead={
              <>
                Um retorno sobre investimento em anúncios médio de{" "}
                <strong className="font-semibold text-white">{SUMMARY.roas}</strong>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-[22px]">
          {CASES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <article className="h-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-gradient-to-b from-[#121218] to-[#0b0b0f]">
                <div
                  className="grid h-[150px] place-items-center border-b border-white/[0.08]"
                  style={{ background: "radial-gradient(300px 160px at 50% 60%, rgba(106,96,230,.35), transparent 70%)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.logo}
                    alt={`Logo ${c.name}`}
                    className={cn(
                      "size-24 rounded-2xl border border-white/10 object-contain shadow-[0_12px_40px_rgba(0,0,0,0.45)]",
                      c.transparent && "bg-black p-3",
                    )}
                  />
                </div>

                <div className="p-6 sm:p-[26px]">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#6f6f7e]">{c.city}</p>
                  <p className="mb-1 mt-2.5 text-[2.5rem] font-black leading-none tracking-[-0.02em] text-[#cfcfff]">
                    {c.roas}
                  </p>
                  <p className="text-[13.5px] leading-normal text-[#b3b3c0]">
                    <b className="font-semibold text-white">{c.invested}</b> investidos →{" "}
                    <b className="font-semibold text-white">{c.returned}</b> em vendas no cardápio
                  </p>
                  <blockquote className="mt-4 border-t border-white/[0.08] pt-4 font-heading text-[15.5px] italic leading-normal text-[#9c9cae]">
                    “{c.quote}”
                  </blockquote>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-11 flex justify-center">
          <OpenLeadModalButton>
            Quero esse resultado!
            <ArrowRight className="size-4" />
          </OpenLeadModalButton>
        </Reveal>
      </Container>
    </section>
  );
}
