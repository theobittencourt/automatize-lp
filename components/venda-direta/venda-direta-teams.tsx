import { Brain, Check, CheckCheck, Crown, Headset } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { LoopVideo } from "@/components/vsl/loop-video";
import { Container, Em, SectionTitle, cardClass } from "@/components/vsl/ui";
import { IconBadge, MockPanel, MockRow, Status } from "@/components/venda-direta/ui";
import { cn } from "@/lib/utils";

// Mesmo vídeo do Mat no WhatsApp da /implementacao
const PHONE_VIDEO = "/images/implementacao/passo-a-passo.mp4";
const PHONE_POSTER = "/images/implementacao/passo-a-passo-poster.jpg";

const CREW = ["Estratégia", "Copy", "Criação", "Vídeo", "Tráfego", "Conteúdo", "Dados"];

// "A Automatize é a agência onde o time inteiro já vem pronto"
export function VendaDiretaAgency() {
  return (
    <section
      className="py-20 sm:py-[6.875rem]"
      style={{ background: "radial-gradient(700px 420px at 80% 30%, rgba(79,78,188,.18), transparent 65%), #08080a" }}
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-[4.375rem]">
        <div>
          <Reveal>
            <SectionTitle
              eyebrow="A agência"
              title={
                <>
                  A Automatize é a agência onde <Em>o time inteiro</Em> já vem pronto.
                </>
              }
              lead="14 especialistas atendendo no seu WhatsApp. Zero assinatura, zero instalação, zero computador: você manda o comando e aprova o que eles entregam."
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className={cn(cardClass, "mt-10 max-w-[30rem] p-5")}>
              <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-tr-sm bg-[#8587ff] px-3.5 py-2.5 text-[14px] font-medium text-[#0a0a0f]">
                Quero tirar o marketing do meu negócio do papel.
              </p>
              <p className="mt-3 w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-[#1a1a24] px-3.5 py-2.5 text-[14px] text-white">
                Fechado. Chamei o time inteiro.
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {CREW.map((c) => (
                  <li key={c} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[11px] uppercase tracking-[0.1em] text-[#c9c9d4]">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <figure className="mx-auto w-[270px] sm:w-[320px]">
            <LoopVideo
              src={PHONE_VIDEO}
              poster={PHONE_POSTER}
              label="O Mat, da Automatize, respondendo pelo WhatsApp"
              className="aspect-[9/16] w-full rounded-[32px] object-cover shadow-[0_50px_100px_rgba(0,0,0,0.65),0_0_70px_rgba(79,78,188,0.25)]"
            />
            <figcaption className="mt-4 text-center text-[13px] leading-snug text-[#9c9caa]">
              Na prática: você pede pelo WhatsApp,
              <br />o time entrega.
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

type Team = {
  tag: string;
  title: React.ReactNode;
  items: string[];
  cost: React.ReactNode;
  panel: { name: string; status: string; rows: { label: string; value: string; done?: boolean }[] };
};

const TEAMS: Team[] = [
  {
    tag: "O time de estratégia e pesquisa",
    title: (
      <>
        Você diz o negócio.
        <br />
        Eles trazem o que tá vendendo.
      </>
    ),
    items: [
      "Pesquisa concorrentes, público e o que está funcionando no mercado",
      "Monta a oferta: promessa, mecanismo e resposta a cada objeção",
      "Cada cliente da agência com a sua Memória da Marca",
    ],
    cost: (
      <>
        O trabalho de um pesquisador e de um estrategista. <b>De R$ 3 mil a R$ 10 mil por mês.</b>
      </>
    ),
    panel: {
      name: "Time de pesquisa",
      status: "Aguardando",
      rows: [
        { label: "Mercado", value: "o que tá vendendo" },
        { label: "Concorrentes", value: "achados" },
        { label: "Anúncios lidos", value: "✓" },
        { label: "Ofertas escaladas", value: "✓" },
        { label: "Dossiê", value: "pronto", done: true },
      ],
    },
  },
  {
    tag: "O time de copy",
    title: (
      <>
        Você conta a ideia.
        <br />
        Eles escrevem tudo.
      </>
    ),
    items: [
      "Página, anúncios, e-mails e mensagens",
      "Roteiro de Reels, carrossel, legenda e WhatsApp",
      "Parte do que você já aprovou, no jeito da marca",
    ],
    cost: (
      <>
        O trabalho de um copywriter. <b>De R$ 7 mil a R$ 12 mil por mês.</b>
      </>
    ),
    panel: {
      name: "Time de copy",
      status: "Escrevendo",
      rows: [
        { label: "Página de vendas", value: "rascunho" },
        { label: "Anúncios · texto", value: "✓" },
        { label: "Anúncios · roteiros", value: "✓" },
      ],
    },
  },
  {
    tag: "O time de criação e arte",
    title: (
      <>
        Você manda a foto.
        <br />
        Eles devolvem a arte pronta.
      </>
    ),
    items: [
      "Foto do celular vira arte profissional, mantendo o que é real",
      "Artes de anúncio, feed e stories",
      "Página montada em cima de um modelo profissional",
    ],
    cost: (
      <>
        O trabalho de um designer. <b>De R$ 3 mil a R$ 8 mil por mês.</b>
      </>
    ),
    panel: {
      name: "Time de criação",
      status: "Montando",
      rows: [
        { label: "Arte", value: "criada pela IA", done: true },
        { label: "Página", value: "modelo" },
        { label: "Feed · Stories", value: "em andamento" },
      ],
    },
  },
  {
    tag: "O time de vídeo e roteiros",
    title: (
      <>
        Você manda a voz.
        <br />
        Eles entregam o vídeo.
      </>
    ),
    items: ["Roteiro e ganchos", "Edição: corte, legenda, trilha e efeitos", "Vídeo com você ou sem você aparecer"],
    cost: (
      <>
        O trabalho de um roteirista e de um editor. <b>Mais de R$ 2.000 por um vídeo só.</b>
      </>
    ),
    panel: {
      name: "Time de vídeo",
      status: "Editando",
      rows: [
        { label: "Vídeo", value: "corte · legenda" },
        { label: "Roteiro · gancho", value: "✓" },
        { label: "Trilha", value: "aplicando" },
      ],
    },
  },
  {
    tag: "O time de tráfego pago",
    title: (
      <>
        Você define o orçamento.
        <br />
        Eles colocam no ar.
      </>
    ),
    items: [
      "Campanha no ar em menos de 5 minutos, sem abrir o gerenciador",
      "Analisa a campanha e aplica as melhores otimizações",
      "Lê os números e diz o que mudar",
    ],
    cost: (
      <>
        O trabalho de um gestor de tráfego. <b>De R$ 3 mil a R$ 6 mil por mês.</b>
      </>
    ),
    panel: {
      name: "Time de tráfego",
      status: "No ar",
      rows: [
        { label: "Anúncio A", value: "no ar", done: true },
        { label: "Anúncio B", value: "no ar", done: true },
        { label: "Anúncio C", value: "no ar", done: true },
        { label: "Leitura", value: "“Troca este criativo”" },
      ],
    },
  },
  {
    tag: "O time de conteúdo e dados",
    title: (
      <>
        Você pede. Eles organizam
        <br />e mostram o que funcionou.
      </>
    ),
    items: [
      "Organiza e agenda o conteúdo nas redes",
      "Cruza os números de tráfego, conteúdo e vendas",
      "Diz qual peça e qual oferta venderam mais",
    ],
    cost: (
      <>
        O trabalho de um social media e de um analista. <b>De R$ 3 mil a R$ 9 mil por mês.</b>
      </>
    ),
    panel: {
      name: "Time de dados",
      status: "Conferido",
      rows: [
        { label: "Painel", value: "peça por peça" },
        { label: "Tráfego · Conteúdo · Vendas", value: "✓" },
        { label: "Vencedora", value: "Peça B", done: true },
      ],
    },
  },
];

// "O que você recebe": os seis times, em linha do tempo numerada
export function VendaDiretaSixTeams() {
  return (
    <section id="times" className="scroll-mt-20 bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="O que você recebe"
            title={
              <>
                <Em>Seis times</Em> trabalhando pra você.
              </>
            }
            lead="Cada um faz o trabalho de alguém que você teria que contratar."
          />
        </Reveal>

        <ol className="relative mt-14 flex flex-col gap-14 border-l border-[#8587ff]/25 pl-7 sm:gap-20 sm:pl-12">
          {TEAMS.map((team, i) => (
            <li key={team.tag} className="relative">
              <span className="absolute -left-7 top-0 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-[#8587ff]/50 bg-[#0d0d12] text-sm font-bold text-[#cfcfff] sm:-left-12">
                {i + 1}
              </span>
              <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                <Reveal>
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8f8fa0]">{team.tag}</p>
                  <h3 className="mt-3 text-[1.6rem] font-black leading-[1.1] tracking-[-0.02em] sm:text-[2.1rem]">{team.title}</h3>
                  <ul className="mt-6 flex flex-col">
                    {team.items.map((item) => (
                      <li key={item} className="flex gap-3 border-b border-white/[0.06] py-3 text-[15px] text-[#c9c9d4]">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#8587ff]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-2xl border border-[#8587ff]/30 bg-gradient-to-b from-[#12122a] to-[#0b0b12] px-5 py-4 text-[15px] leading-relaxed text-[#c9c9d4] [&_b]:font-semibold [&_b]:text-white">
                    {team.cost}
                  </p>
                </Reveal>

                <Reveal delay={0.08}>
                  <MockPanel className="p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <b className="font-semibold text-white">{team.panel.name}</b>
                      <Status>● {team.panel.status}</Status>
                    </div>
                    <div className="rounded-xl border border-white/[0.06] bg-[#0d0d12] px-4 py-3.5">
                      {team.panel.rows.map((row) => (
                        <MockRow key={row.label} {...row} />
                      ))}
                    </div>
                  </MockPanel>
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const EXTRAS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Brain,
    title: "A Memória da Marca",
    text: "Guarda tudo o que você aprova: tom, cores, produtos, ofertas e público. Cada peça sai com a cara do negócio.",
  },
  {
    icon: Crown,
    title: "O Modo Diretor",
    text: "Você como diretor, os gerentes e o revisor. Você fala com um, e o time inteiro trabalha.",
  },
  {
    icon: CheckCheck,
    title: "O revisor",
    text: "Confere cada peça antes de chegar em você.",
  },
  {
    icon: Headset,
    title: "O suporte na conversa",
    text: "Travou? Você pergunta na conversa e ele responde na hora, 24/7.",
  },
];

// "E tudo o que vem junto"
export function VendaDiretaExtras() {
  return (
    <section className="bg-[#08080a] pb-20 sm:pb-[6.875rem]">
      <Container>
        <Reveal>
          <h2 className="text-[1.75rem] font-black tracking-[-0.02em] sm:text-[2.2rem]">
            E tudo o que <Em>vem junto</Em>.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRAS.map((x, i) => (
            <Reveal key={x.title} delay={i * 0.05}>
              <article className={cn(cardClass, "h-full p-6")}>
                <IconBadge icon={x.icon} className="mb-5" />
                <h3 className="mb-2 text-[17px] font-bold">{x.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-[#a9a9b8]">{x.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
