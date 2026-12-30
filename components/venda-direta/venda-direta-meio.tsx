import { ArrowRight, Check, Pencil, User, X } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { Container, Em, Eyebrow, SectionTitle, cardClass } from "@/components/vsl/ui";
import { IconBadge } from "@/components/venda-direta/ui";
import { cn } from "@/lib/utils";

const PAINS = [
  {
    title: "Você depende de gente",
    items: [
      "Paga a agência e espera semanas por uma peça",
      "Corrige o texto que voltou errado",
      "Cada ajuste é uma fila, e a conta chega todo mês",
    ],
  },
  {
    title: "Você tentou aprender",
    items: [
      "Comprou o curso e parou na metade",
      "Sabe um pouquinho de cada coisa, e nada sai por inteiro",
      "Baixou agente, instalou e travou",
    ],
  },
  {
    title: "Você tá começando do zero",
    items: [
      "Não sabe o que postar primeiro",
      "Não tem caixa pra pagar time nem anúncio",
      "Tem vergonha de aparecer e de escrever",
    ],
  },
];

// "Qual é o seu Meio?": as três situações + a faixa "a culpa não é sua"
export function VendaDiretaPains() {
  return (
    <section className="bg-[#08080a] pt-20 sm:pt-[6.5rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Qual é o seu Meio?"
            title={
              <>
                O que fica entre o seu comando e <Em>a peça pronta</Em>?
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {PAINS.map((pain, i) => (
            <Reveal key={pain.title} delay={i * 0.06}>
              <article className="h-full rounded-[22px] border border-white/[0.08] bg-gradient-to-b from-[#111116] to-[#0b0b0f] p-7">
                <h3 className="mb-5 text-lg font-bold">{pain.title}</h3>
                <ul className="flex flex-col">
                  {pain.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-t border-white/[0.06] py-3.5 text-[15px] leading-relaxed text-[#a9a9b8] first:border-t-0 first:pt-0"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-[#fb2c36]/30 bg-[#fb2c36]/10 text-[#ff8f8f]">
                        <X aria-hidden className="size-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* faixa de transição, no padrão da /implementacao */}
      <div className="mt-20 border-y border-white/[0.06] bg-[#050506] px-5 py-12 text-center sm:mt-24 sm:py-14">
        <p className="text-balance text-[1.4rem] font-bold leading-snug tracking-[-0.015em] sm:text-3xl">
          A culpa não é sua.
          <br />
          <span className="text-[#9c9caa]">
            O mercado <Em>vende o caminho</Em>. Ninguém vende a chegada.
          </span>
        </p>
      </div>
    </section>
  );
}

const TOOLS = ["Vídeo", "Arte", "Página"];
const INSIDE = ["Linha Direta", "WhatsApp", "Pesquisa", "Copy", "Criação", "Tráfego"];
const ZEROS = ["Zero assinatura", "Zero instalação", "Zero computador"];

function Chip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-lg border px-2.5 py-1.5 text-center text-[12px]",
        active ? "border-[#8587ff]/60 bg-[#8587ff] font-semibold text-[#0a0a0f]" : "border-white/[0.08] bg-white/[0.03] text-[#c9c9d4]",
      )}
    >
      {children}
    </span>
  );
}

// "O Meio" (o problema) x "A Linha Direta" (a saída)
export function VendaDiretaLinhaDireta() {
  return (
    <section
      className="py-20 sm:py-[6.875rem]"
      style={{ background: "radial-gradient(700px 420px at 85% 20%, rgba(79,78,188,.18), transparent 65%), #08080a" }}
    >
      <Container className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[4.375rem]">
        <div>
          <Reveal>
            <IconBadge icon={Pencil} className="mb-6" />
            <h2 className="max-w-[36rem] text-balance text-[2rem] font-black leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem]">
              Entre o seu comando e a peça pronta, sempre tem <Em>alguém no meio</Em>.
            </h2>
          </Reveal>

          <div className="mt-9 flex flex-col gap-8 text-[15px] leading-relaxed text-[#a9a9b8]">
            <Reveal>
              <h3 className="mb-1.5 text-base font-bold text-white">Pra tirar uma ideia do papel, o mercado te dá dois caminhos.</h3>
              <p>
                Contratar: você paga, entra na fila e espera. Ou aprender: dezenas de
                horas de aula, e no fim quem faz tudo ainda é você.
              </p>
            </Reveal>

            <Reveal>
              <h3 className="mb-1.5 text-base font-bold text-white">Tem quem tente a IA solta.</h3>
              <p>
                Uma ferramenta faz o vídeo, outra faz a página, outra faz a arte. E
                você ainda instala tudo e junta tudo na mão.
              </p>
              <div aria-hidden className="mt-5 grid max-w-[420px] grid-cols-3 gap-2.5">
                {TOOLS.map((t) => (
                  <span key={t} className="rounded-xl border border-white/[0.08] bg-[#0d0d12] px-3 py-3 text-center">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#a685ff]">{t}</span>
                    <span className="text-[13px] text-[#c9c9d4]">ferramenta</span>
                  </span>
                ))}
                <span className="col-span-3 mx-auto flex items-center gap-1.5 rounded-xl border border-dashed border-white/15 px-4 py-2 text-[13px] text-[#9c9caa]">
                  <User className="size-3.5" /> Você, juntando tudo
                </span>
              </div>
            </Reveal>

            <Reveal>
              <h3 className="mb-1.5 text-base font-bold text-white">Eu chamo isso de o Meio.</h3>
              <p>
                E a gente hackeou ele: uma agência só, com o time inteiro dentro, que
                leva o seu comando até a peça pronta.
              </p>
              <div aria-hidden className="mt-5 flex flex-col items-center gap-3 sm:flex-row">
                <span className="rounded-xl border border-white/10 bg-[#0d0d12] px-4 py-3 text-sm text-white">Seu comando</span>
                <ArrowRight className="size-4 rotate-90 text-[#8587ff] sm:rotate-0" />
                <span className="rounded-2xl border border-[#8587ff]/35 bg-[#12122a] p-3 shadow-[0_20px_60px_rgba(79,78,188,0.25)]">
                  <span className="mb-2 block text-center text-[13px] font-bold text-white">● Automatize</span>
                  <span className="grid grid-cols-2 gap-1.5">
                    {INSIDE.map((x, i) => (
                      <Chip key={x} active={i === 0}>
                        {x}
                      </Chip>
                    ))}
                  </span>
                </span>
                <ArrowRight className="size-4 rotate-90 text-[#8587ff] sm:rotate-0" />
                <span className="rounded-xl border border-[#00bb7f]/30 bg-[#00bb7f]/[0.08] px-4 py-3 text-sm text-white">Peça pronta</span>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="lg:pt-20">
          <p className="font-heading text-[2.6rem] italic leading-none text-[#a685ff] sm:text-[3.2rem]">A Linha Direta.</p>
          <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-[#c9c9d4] sm:text-[17px]">
            Você fala direto com a IA, sem instalar nada. Não tem ferramenta no meio,
            não tem plano de terceiro por fora, não tem gente no meio. Só a sua
            conversa e a agência.
          </p>
          <ul className={cn(cardClass, "mt-8 max-w-[30rem] px-6 py-2")}>
            {ZEROS.map((z) => (
              <li key={z} className="flex items-center justify-between border-t border-white/[0.06] py-4 text-[15px] font-semibold first:border-t-0">
                {z}
                <span className="grid size-6 place-items-center rounded-full bg-[#00bb7f]/15 text-[#3ee0a8]">
                  <Check aria-hidden className="size-3.5" />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

const TEAMS = [
  {
    title: "Quem escreve",
    text: "Alguém que pesquise o mercado, monte a oferta e escreva a página, os roteiros, as legendas e os anúncios.",
  },
  {
    title: "Quem cria",
    text: "Alguém que transforme a foto do celular em arte, edite os vídeos e monte a página. Sem você esperar uma semana por cada ajuste.",
  },
  {
    title: "Quem anuncia",
    text: "Alguém que suba a campanha, olhe os números todo dia e te diga o que mudar.",
  },
];

// "O que você precisaria": os três times
export function VendaDiretaThreeTeams() {
  return (
    <section className="border-t border-white/5 bg-[#0a0a0f] py-20 sm:py-[6.875rem]">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>O que você precisaria</Eyebrow>
          <h2 className="max-w-[30rem] text-balance text-[2rem] font-black leading-[1.08] tracking-[-0.025em] sm:text-[2.875rem]">
            Pra fazer o marketing de qualquer negócio, você precisaria de <Em>três times</Em>.
          </h2>
        </Reveal>

        <ul className="flex flex-col">
          {TEAMS.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.06}>
              <li className="border-t border-white/[0.08] py-7 first:border-t-0 first:pt-0 lg:first:pt-2">
                <h3 className="mb-2 text-xl font-bold">{t.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{t.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
