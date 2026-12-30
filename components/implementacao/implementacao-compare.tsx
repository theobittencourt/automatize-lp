import { Reveal } from "@/components/landing/reveal";
import { VslCompare } from "@/components/vsl/sections";
import { Em } from "@/components/vsl/ui";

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

// Seção 06 · comparativo
export function ImplementacaoCompare() {
  return (
    <VslCompare
      eyebrow="Comparativo"
      title={
        <>
          Três formas de vender.
          <br />
          Só uma deixa o cliente <Em>com você</Em>.
        </>
      }
      columns={COLUMNS}
      rows={ROWS}
      ours={2}
    >
      <Reveal>
        <p className="mx-auto mt-10 max-w-[760px] text-center text-base leading-relaxed text-[#c9c9d4] sm:text-lg">
          A Automatize não é uma agência mais barata. É a <Em>saída</Em> do
          modelo em que você paga para vender pouco e sem margem.
        </p>
      </Reveal>
    </VslCompare>
  );
}
