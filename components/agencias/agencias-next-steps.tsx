import { Reveal } from "@/components/landing/reveal";
import { Container, SectionTitle } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Você preenche a aplicação",
    text: "Sete perguntas sobre a sua agência. Não é compra: é aplicação. As respostas dizem se a reunião faz sentido.",
  },
  {
    title: "A reunião direta",
    text: "A gente abre a tecnologia, mostra a entrega, os ativos e a economia que ela gera. Você vê o que a sua agência vira com isso dentro.",
  },
  {
    title: "A implementação junto",
    text: "A primeira turma é pequena porque cada agência é implementada junto com a gente, no detalhe. Não é falsa escassez: é capacidade de implementação.",
  },
];

// Próximo passo: aplicação → reunião → implementação
export function AgenciasNextSteps() {
  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Próximo passo"
            title={
              <>
                Aplicação, reunião, implementação.
                <br className="hidden sm:block" /> Nessa ordem.
              </>
            }
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <li
                  className={cn(
                    "h-full rounded-[20px] border p-6 sm:p-7",
                    last
                      ? "border-[#8587ff]/35 bg-gradient-to-b from-[#1a1a3a] to-[#0b0b12]"
                      : "border-white/[0.08] bg-gradient-to-b from-[#101015] to-[#0b0b0f]",
                  )}
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f8fa0]">Etapa {i + 1}</p>
                  <h3 className="mb-2 mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-[#a9a9b8]">{s.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>

        <Reveal>
          <p className="mt-6 text-[13px] text-[#8f8fa0]">
            Se na reunião você concluir que não faz sentido para a sua agência, você
            sai com o mapa de como montar isso sozinho.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
