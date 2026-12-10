import { Bot, CalendarClock, RefreshCcw, Sparkles, TrendingUp } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { LoopVideo } from "@/components/vsl/loop-video";
import { Container, Em, SectionTitle, cardClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

// Vídeo da pasta "Mockup" do Drive (mat_whatsapp_1080x1920.mp4), comprimido
// para 720p sem áudio. O próprio vídeo já vem com a moldura do celular.
const PHONE_VIDEO = "/images/implementacao/passo-a-passo.mp4";
const PHONE_POSTER = "/images/implementacao/passo-a-passo-poster.jpg";

const STEPS = [
  {
    title: "Conecte o seu cardápio",
    note: "(5 minutos)",
    text: "Cole o link do cardápio, conecte o Instagram e a conta de anúncios. A IA lê o seu menu, as fotos, os preços e a sua identidade visual.",
  },
  {
    title: "Defina o seu orçamento",
    text: "Você decide quanto investir; a parte técnica é toda dela. Nada de contrato de mídia, nada de taxa de gestão escondida.",
  },
  {
    title: "A IA assume daqui",
    text: "Ela cria as artes dos pratos, escreve e publica os posts, monta e otimiza as campanhas. Você aprova pelo WhatsApp, entre um pedido e outro.",
  },
];

const FEATURES = [
  {
    icon: CalendarClock,
    title: "Conteúdo no automático",
    text: "Posts planejados, legendas escritas e publicação agendada. O seu perfil deixa de ser um deserto e passa a vender.",
  },
  {
    icon: TrendingUp,
    title: "Tráfego pago de verdade",
    text: "Campanhas no Instagram e no Facebook criadas em menos de cinco minutos, apontando para o seu cardápio, não para o perfil.",
  },
  {
    icon: RefreshCcw,
    title: "Otimização em tempo real",
    text: "Ela acompanha o custo por pedido e ajusta o que está ruim sem você pedir. Pausa o criativo cansado, sobe o que está vendendo.",
  },
];

function FeatureIcon({ icon: Icon }: { icon: typeof Bot }) {
  return (
    <span className="mb-5 grid size-11 place-items-center rounded-xl border border-[#8587ff]/30 bg-[#4f4ebc]/20 text-[#cfcfff]">
      <Icon aria-hidden className="size-[18px]" />
    </span>
  );
}

function Phone() {
  return (
    <figure className="mx-auto w-[270px] sm:w-[320px]">
      <LoopVideo
        src={PHONE_VIDEO}
        poster={PHONE_POSTER}
        label="O Mat, gestor de tráfego da Automatize, respondendo pelo WhatsApp"
        className="aspect-[9/16] w-full rounded-[32px] object-cover shadow-[0_50px_100px_rgba(0,0,0,0.65),0_0_70px_rgba(79,78,188,0.25)]"
      />
      <figcaption className="mt-4 text-center text-[13px] leading-snug text-[#9c9caa]">
        Na prática: você pede pelo WhatsApp,
        <br />o Mat entrega.
      </figcaption>
    </figure>
  );
}

// Seção 04 · como funciona (mecanismo) + "o que ela faz por você"
export function ImplementacaoHow() {
  return (
    <>
      <section
        id="como-funciona"
        className="py-20 sm:py-[6.875rem]"
        style={{ background: "radial-gradient(700px 420px at 80% 30%, rgba(79,78,188,.18), transparent 65%), #08080a" }}
      >
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Como funciona"
              title={
                <>
                  Você conecta. Define o orçamento.
                  <br />A <Em>IA</Em> faz o resto.
                </>
              }
              lead="Não é um painel cheio de ferramentas complexas. É um time de marketing inteiro trabalhando sozinho todos os dias sem descanso."
            />
          </Reveal>

          <div className="mt-12 grid items-center gap-14 lg:mt-[3.75rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[4.375rem]">
            <ol className="flex flex-col gap-3.5">
              {STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.06}>
                  <li className={cn(cardClass, "grid grid-cols-[44px_1fr] gap-4 rounded-[18px] p-5 sm:grid-cols-[52px_1fr] sm:gap-5 sm:p-[26px]")}>
                    <span className="grid size-11 place-items-center rounded-[14px] border border-[#8587ff]/35 bg-[#4f4ebc]/20 text-[17px] font-bold text-[#cfcfff] sm:size-[52px]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="mb-1.5 text-lg font-bold sm:text-[19px]">
                        {step.title}{" "}
                        {step.note && <span className="text-xs font-semibold text-[#9c9caa]">{step.note}</span>}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <Phone />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-[#08080a] pb-20 sm:pb-[6.875rem]">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="O que ela faz por você"
              title={
                <>
                  Um time de marketing inteiro,
                  <br />
                  rodando <Em>todos os dias</Em>.
                </>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
            <Reveal className="md:col-span-3">
              <article className={cn(cardClass, "grid items-center gap-8 p-7 sm:p-[38px] md:grid-cols-2 md:gap-9")}>
                <div>
                  <FeatureIcon icon={Sparkles} />
                  <h3 className="mb-2 text-lg font-bold sm:text-[18.5px]">Arte profissional sem fotógrafo</h3>
                  <p className="text-[14.5px] leading-relaxed text-[#a9a9b8]">
                    A foto amadora que você tirou no celular vira arte pronta para
                    vender, com logo, preço e fundo. Sem estúdio, sem esperar três
                    dias.
                  </p>
                </div>
                {/* TODO: trocar por um antes/depois real de cliente (as duas são do HTML de referência) */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { src: "/images/implementacao/foto-celular.webp", label: "Foto do celular" },
                    { src: "/images/implementacao/arte-ia.webp", label: "Arte da IA" },
                  ].map((img) => (
                    <div key={img.label} className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.label}
                        loading="lazy"
                        className="aspect-square w-full rounded-xl border border-white/[0.08] object-cover"
                      />
                      <span className="absolute bottom-2 left-2 rounded-md border border-white/[0.08] bg-[#06060a]/70 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-[#d9d8ea]">
                        {img.label}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>

            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <article className={cn(cardClass, "h-full p-7 sm:p-[30px]")}>
                  <FeatureIcon icon={f.icon} />
                  <h3 className="mb-2 text-lg font-bold sm:text-[18.5px]">{f.title}</h3>
                  <p className="text-[14.5px] leading-relaxed text-[#a9a9b8]">{f.text}</p>
                </article>
              </Reveal>
            ))}

            <Reveal className="md:col-span-3">
              <article className={cn(cardClass, "grid items-center gap-6 p-7 sm:p-[30px] md:grid-cols-[1fr_auto] md:gap-8")}>
                <div>
                  <FeatureIcon icon={Bot} />
                  <h3 className="mb-2 text-lg font-bold sm:text-[18.5px]">Gestor pelo WhatsApp</h3>
                  <p className="text-[14.5px] leading-relaxed text-[#a9a9b8]">
                    Você não precisa abrir o sistema. Temos o <strong className="font-semibold text-white">Mat</strong>!
                    Uma IA que funciona como seu Gestor dentro do WhatsApp e faz tudo
                    pra você.
                  </p>
                </div>
                <OpenLeadModalButton className="cursor-pointer rounded-xl border border-white/[0.14] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#8587ff]/60 hover:bg-[#4f4ebc]/15">
                  Ver o Mat na reunião →
                </OpenLeadModalButton>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
