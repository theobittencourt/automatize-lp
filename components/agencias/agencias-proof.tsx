import { Reveal } from "@/components/landing/reveal";
import { Container, SectionTitle, cardClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const NUMBERS = [
  { value: "500+", label: "clientes ativos em menos de quatro meses, com recorrência" },
  { value: "5", label: "pessoas na operação: três vendendo, duas no suporte" },
  { value: "R$865 mil", label: "em vendas rastreadas a partir de R$65 mil investidos em anúncio" },
];

// No HTML de referência os clientes aparecem como etiquetas de texto
const CLIENTS = ["Zeca Pizzaria", "Gible's", "Cuscuz Mania"];

// Prova: a própria Automatize é o case
export function AgenciasProof() {
  return (
    <section id="prova" className="border-t border-white/5 bg-[#0a0a0f] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Prova"
            title="Menos de quatro meses. Mais de 500 clientes. Cinco pessoas."
            lead="E nenhum designer, nenhum gestor de tráfego, nenhum editor na folha."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {NUMBERS.map((n, i) => (
            <Reveal key={n.value} delay={i * 0.06}>
              <div className={cn(cardClass, "h-full p-7")}>
                <p className="text-[2.4rem] font-black leading-none tracking-[-0.02em] text-white">{n.value}</p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#a9a9b8]">{n.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <ul className="mt-6 flex flex-wrap items-center gap-2.5">
            {CLIENTS.map((c) => (
              <li key={c} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] text-[#c9c9d4]">
                {c}
              </li>
            ))}
            <li className="px-2 text-[13px] text-[#8f8fa0]">+ outros no Instagram</li>
          </ul>
        </Reveal>

        <Reveal>
          <p className="mt-8 max-w-[720px] border-l-2 border-[#8587ff] bg-[#4f4ebc]/10 py-4 pl-5 pr-4 text-[15px] leading-relaxed text-[#c9c9d4]">
            <b className="font-semibold text-white">A Automatize é o único case desta máquina.</b>{" "}
            A gente testou na nossa operação, com o nosso dinheiro, durante quatro
            meses, antes de abrir para fora.
          </p>
          <p className="mt-5 max-w-[720px] text-[11.5px] leading-relaxed text-[#6f6f7e]">
            Resultados calculados sobre o valor de compra reportado pela Meta nas
            campanhas de venda. Cada operação tem ticket, região e orçamento próprios,
            e os números não representam garantia de resultado.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
