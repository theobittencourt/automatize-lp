import { Reveal } from "@/components/landing/reveal";
import { Container, Em, SectionTitle } from "@/components/vsl/ui";

const CARDS = [
  {
    tag: "O marketplace",
    title: "De cada R$100 que entram por lá, mais de R$20 não são seus.",
    text: "E quanto mais você vende, mais você paga para vender. Você está financiando o crescimento de outra empresa com a sua margem.",
  },
  {
    tag: "A agência",
    title: "R$2.000 por mês por post bonito e relatório colorido.",
    text: "Reunião que não acaba, contrato de 12 meses e nenhuma resposta para a única pergunta que importa: quantos pedidos isso me trouxe? No fim do mês, você tem uma despesa e não um investimento.",
  },
];

// Seção 03 · o problema (os dois donos do seu marketing) + faixa de transição
export function ImplementacaoProblem() {
  return (
    <section className="bg-[#08080a] pt-20 sm:pt-[6.5rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="O problema"
            title={
              <>
                Seu marketing tem <Em>dois donos</Em>.
                <br />
                Nenhum deles é você.
              </>
            }
            lead="Enquanto isso, o seu restaurante trabalha para pagar a conta dos dois."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
          {CARDS.map((card, i) => (
            <Reveal key={card.tag} delay={i * 0.08}>
              <article className="h-full rounded-[22px] border border-white/[0.08] bg-gradient-to-b from-[#111116] to-[#0b0b0f] p-7 sm:p-[38px]">
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#fb2c36]/20 bg-[#fb2c36]/[0.08] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff8f8f]">
                  <span aria-hidden className="size-1.5 rounded-full bg-current" />
                  {card.tag}
                </p>
                <h3 className="mb-3.5 text-[1.4rem] font-bold leading-tight tracking-[-0.01em] sm:text-[1.7rem]">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#b3b3c0] sm:text-base">{card.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* faixa preta de transição pedida no Docs */}
      <div className="mt-20 border-y border-white/[0.06] bg-[#050506] px-5 py-12 text-center sm:mt-24 sm:py-14">
        <p className="text-balance text-[1.4rem] font-bold tracking-[-0.015em] sm:text-3xl">
          Você paga <Em>duas vezes</Em> para vender — e nenhuma delas é sua.
        </p>
      </div>
    </section>
  );
}
