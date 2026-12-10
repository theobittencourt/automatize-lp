import { Check, X } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { Container, Em, SectionTitle } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const COLUMNS = ["Agência tradicional", "iFood e marketplaces", "Automatize"] as const;

const ROWS: { label: string; values: [string, string, string] }[] = [
  { label: "Custo mensal", values: ["R$2.000 ou mais", "12% a 27% de cada pedido", "A partir de R$497"] },
  { label: "De quem é o cliente", values: ["Da agência", "Do marketplace", "Seu"] },
  { label: "Prazo para começar", values: ["Semanas de onboarding", "Imediato, mas caro", "Menos de 24h"] },
  { label: "Quem opera", values: ["Você aprova tudo e cobra", "Você paga a comissão", "A IA executa"] },
  {
    label: "O que você recebe",
    values: ["Post e relatório", "Pedido com margem menor", "Pedido no seu cardápio, com margem inteira"],
  },
];

const OURS = 2; // índice da coluna da Automatize

function Mark({ ours }: { ours: boolean }) {
  return ours ? (
    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#00bb7f]" />
  ) : (
    <X aria-hidden className="mt-0.5 size-4 shrink-0 text-[#ff6b6b]" />
  );
}

// Seção 06 · comparativo. Tabela no desktop, 3 cards empilhados no mobile.
export function ImplementacaoCompare() {
  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Comparativo"
            title={
              <>
                Três formas de vender.
                <br />
                Só uma deixa o cliente <Em>com você</Em>.
              </>
            }
          />
        </Reveal>

        {/* desktop */}
        <Reveal className="mt-14 hidden md:block">
          <table className="w-full table-fixed overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0d0d12] text-left [border-collapse:separate] [border-spacing:0]">
            <thead>
              <tr className="text-xs font-semibold uppercase tracking-[0.12em]">
                <th className="w-[24%] bg-[#111117] px-6 py-5" />
                {COLUMNS.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={cn(
                      "px-6 py-5",
                      i === OURS ? "w-[28%] bg-[#2a287a]/70 text-white" : "bg-[#111117] text-[#9a9aab]",
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="border-t border-white/[0.08] px-6 py-5 text-[15px] font-semibold text-white">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className={cn(
                        "border-t border-white/[0.08] px-6 py-5 align-top text-[15px]",
                        i === OURS ? "bg-[#4f4ebc]/20 font-medium text-white" : "text-[#c5c5d2]",
                      )}
                    >
                      <span className="flex gap-2.5">
                        <Mark ours={i === OURS} />
                        {v}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* mobile */}
        <div className="mt-10 flex flex-col gap-4 md:hidden">
          {COLUMNS.map((col, c) => (
            <Reveal key={col}>
              <article
                className={cn(
                  "rounded-[20px] border p-6",
                  c === OURS ? "border-[#8587ff]/50 bg-[#4f4ebc]/20" : "border-white/[0.08] bg-[#0d0d12]",
                )}
              >
                <h3 className={cn("mb-4 text-sm font-semibold uppercase tracking-[0.12em]", c === OURS ? "text-white" : "text-[#9a9aab]")}>
                  {col}
                </h3>
                <dl className="flex flex-col gap-3.5">
                  {ROWS.map((row) => (
                    <div key={row.label}>
                      <dt className="text-xs text-[#8f8fa0]">{row.label}</dt>
                      <dd className="mt-1 flex gap-2 text-[15px] text-[#e0e0ea]">
                        <Mark ours={c === OURS} />
                        {row.values[c]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-[760px] text-center text-base leading-relaxed text-[#c9c9d4] sm:text-lg">
            A Automatize não é uma agência mais barata. É a <Em>saída</Em> do
            modelo em que você paga para vender pouco e sem margem.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
