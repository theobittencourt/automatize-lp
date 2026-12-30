import { Reveal } from "@/components/landing/reveal";
import { Container, Em } from "@/components/vsl/ui";
import { BuyButton, TrustRow } from "@/components/venda-direta/ui";

const ITEMS = [
  { title: "A Linha Direta.", text: "Você fala direto com a IA no WhatsApp, sem instalar nada." },
  { title: "Os 14 especialistas, em seis times.", text: "Estratégia, copy, criação, vídeo, tráfego e conteúdo." },
  { title: "A Memória da Marca.", text: "Cada peça sai sabendo o tom, as cores e o que você aprova." },
  { title: "O Modo Diretor.", text: "Você como diretor, os gerentes e o revisor." },
  { title: "O suporte na conversa, 24/7.", text: "" },
  { title: "Os modelos prontos.", text: "Página, arte e roteiro." },
];

// TODO: confirmar preço e parcelamento com o checkout
const PRICE = { installments: 12, installment: ["41", "06"], cash: "R$ 397" };

// "Tudo o que você leva": a oferta, num card que lembra um ingresso
export function VendaDiretaOffer() {
  return (
    <section
      id="oferta"
      className="scroll-mt-20 py-20 sm:py-[6.875rem]"
      style={{ background: "radial-gradient(800px 480px at 50% 30%, rgba(79,78,188,.28), transparent 70%), #08080a" }}
    >
      <Container>
        <Reveal className="mx-auto max-w-[560px]">
          <div className="rounded-[28px] border border-[#8587ff]/35 bg-gradient-to-b from-[#14142c] to-[#0b0b12] px-6 py-10 shadow-[0_40px_120px_rgba(79,78,188,0.35)] sm:px-11 sm:py-12">
            <h2 className="text-center text-[1.9rem] font-black tracking-[-0.02em] sm:text-[2.3rem]">
              Tudo o que <Em>você leva</Em>
            </h2>

            <ul className="mt-8 flex flex-col gap-4">
              {ITEMS.map((item) => (
                <li key={item.title} className="flex gap-3 text-[15px] leading-relaxed text-[#a9a9b8]">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#00bb7f]" />
                  <span>
                    <b className="font-semibold text-white">{item.title}</b> {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-[13.5px] leading-relaxed text-[#a9a9b8]">
              <p className="font-semibold text-white">● Bônus: o Arquivo do que Funciona.</p>
              <p className="mt-1">
                <b className="font-semibold text-white">Nenhum plano de terceiro para pagar.</b> Sem
                gente no meio e sem assinatura de terceiro por fora: por isso custa uma
                fração do preço de agência.
              </p>
            </div>

            {/* picote do "ingresso" */}
            <div aria-hidden className="my-9 border-t border-dashed border-white/15" />

            <div className="text-center">
              <p className="flex items-baseline justify-center gap-1.5 text-[#c9c9d4]">
                <span className="font-heading text-lg italic">{PRICE.installments}x</span>
                <span className="text-base">de R$</span>
                <span className="text-[4.2rem] font-black leading-none tracking-[-0.04em] text-white">{PRICE.installment[0]}</span>
                <span className="text-xl font-semibold text-white">,{PRICE.installment[1]}</span>
              </p>
              <p className="mt-2 text-[15px] text-[#c9c9d4]">
                ou <b className="font-semibold text-white underline decoration-[#8587ff] underline-offset-4">{PRICE.cash} à vista</b>
              </p>

              <div className="mt-8 flex flex-col items-center gap-4">
                <BuyButton className="w-full sm:w-auto" />
                <TrustRow />
              </div>

              {/* código de barras decorativo */}
              <div
                aria-hidden
                className="mx-auto mt-8 h-10 w-56 opacity-60 [background:repeating-linear-gradient(90deg,#fff_0_2px,transparent_2px_4px,#fff_4px_5px,transparent_5px_8px,#fff_8px_11px,transparent_11px_13px)]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Selo de garantia + "7 dias pra tirar a dúvida do lado de dentro"
export function VendaDiretaGuarantee() {
  return (
    <section className="bg-[#08080a] py-20 text-center sm:py-[6.5rem]">
      <Container>
        <Reveal>
          <div className="mx-auto grid size-36 place-items-center rounded-full border-[3px] border-[#8587ff] bg-[#0d0d12] shadow-[0_0_80px_rgba(133,135,255,0.35)] outline-dashed outline-1 -outline-offset-[10px] outline-[#8587ff]/50">
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#cfcfff]">Garantia</span>
              <span className="block text-[3.2rem] font-black leading-none">7</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#cfcfff]">dias</span>
            </span>
          </div>
          <h2 className="mt-10 text-balance text-[2rem] font-black leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem]">
            7 dias pra tirar a dúvida
            <br />
            <Em>do lado de dentro</Em>.
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-base leading-relaxed text-[#b9b9c6] sm:text-lg">
            Conecta. Manda um comando: uma arte, um anúncio, um post. Se não for tudo o
            que você viu aqui,{" "}
            <b className="font-semibold text-white underline decoration-[#8587ff] underline-offset-4">
              você pede o seu dinheiro de volta em até 7 dias
            </b>
            . E tá tudo certo.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

const STATS = [
  { value: "R$ 2,2 mi", label: "faturados em 90 dias, saindo de R$ 500 mil" },
  { value: "100k/dia", label: "a operação que construo hoje" },
];

// "Quem vai te guiar": Arthur Padrão
export function VendaDiretaFounder() {
  return (
    <section className="border-t border-white/5 bg-[#0a0a0f] py-20 sm:py-[6.875rem]">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8f8fa0]">Quem vai te guiar</p>
          <h2 className="text-[2.2rem] font-black leading-[1.05] tracking-[-0.025em] sm:text-[3rem]">
            Prazer, sou
            <br />
            <Em>Arthur Padrão</Em>.
          </h2>
          <p className="mt-6 text-base font-semibold text-white">
            Empresário, mentor de negócios digitais e especialista em tráfego.
          </p>
          <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-[#a9a9b8] sm:text-base">
            Saiu de R$ 500 mil para R$ 2,2 milhões em 90 dias e hoje conduz uma operação
            de R$ 100 mil por dia. Mais de 1.000 empresas já aplicaram os métodos que
            criei, e tudo o que funciona na prática entra na Automatize.
          </p>
          <dl className="mt-9 grid max-w-[30rem] grid-cols-2 gap-6">
            {STATS.map((s) => (
              <div key={s.value}>
                <dt className="text-[2rem] font-black leading-none tracking-[-0.02em] text-[#a685ff] sm:text-[2.4rem]">{s.value}</dt>
                <dd className="mt-2 text-[13.5px] leading-snug text-[#a9a9b8]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* TODO: foto do Arthur (não veio no Drive). Por enquanto, só o fundo, e
            só no desktop (no celular seria um quadro vazio). */}
        <Reveal delay={0.08} className="hidden lg:block">
          <div
            aria-hidden
            className="aspect-[4/5] w-full rounded-[28px] border border-white/[0.08] bg-[radial-gradient(circle_at_70%_30%,rgba(166,133,255,.35),transparent_60%),radial-gradient(#ffffff14_1px,transparent_1px)] bg-[length:auto,18px_18px] lg:aspect-square"
          />
        </Reveal>
      </Container>
    </section>
  );
}

// "Agora você tem dois caminhos"
export function VendaDiretaTwoPaths() {
  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <h2 className="text-center text-[2rem] font-black leading-[1.08] tracking-[-0.025em] sm:text-[2.875rem]">
            Agora você tem
            <br />
            <Em>dois caminhos</Em>.
          </h2>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-[760px] items-center gap-5 md:grid-cols-2">
          <Reveal>
            <article className="rounded-[22px] border border-white/[0.08] bg-gradient-to-b from-[#111116] to-[#0b0b0f] p-6 sm:p-7">
              <ul aria-hidden className="flex flex-col gap-2.5 text-sm">
                {[
                  ["A agência", "na fila..."],
                  ["O curso", "parado na metade"],
                  ["Você", "esperando alguém"],
                ].map(([a, b]) => (
                  <li key={a} className="flex justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                    <span className="text-white">{a}</span>
                    <span className="text-[#8f8fa0]">{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8f8fa0]">Continuar como tá</p>
              <h3 className="mt-1.5 text-xl font-bold">Esperando a agência.</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#a9a9b8]">
                Comprando mais um curso. Baixando mais um agente. A ideia parada,
                esperando alguém.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="rounded-[22px] border border-[#8587ff]/50 bg-gradient-to-b from-[#16163a] to-[#0b0b12] p-6 shadow-[0_30px_90px_rgba(79,78,188,0.35)] sm:p-7">
              <ul aria-hidden className="flex flex-col gap-2.5 text-sm">
                {[
                  ["A arte", "Pronta"],
                  ["O vídeo", "Pronto"],
                  ["A campanha", "No ar"],
                ].map(([a, b]) => (
                  <li key={a} className="flex justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                    <span className="text-white">{a}</span>
                    <span className="font-heading text-base italic text-[#a685ff]">{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a685ff]">Linha Direta</p>
              <h3 className="mt-1.5 text-xl font-bold">Comandar o Meio.</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#c9c9d4]">
                Mandou o comando e aprovou. E vê o marketing do negócio{" "}
                <b className="font-semibold text-white">no ar ainda esta semana.</b>
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-12 flex flex-col items-center gap-4">
          <BuyButton />
          <TrustRow />
        </Reveal>
      </Container>
    </section>
  );
}
