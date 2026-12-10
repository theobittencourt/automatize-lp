import { MoreVertical, SendHorizontal } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { Container, SectionTitle, cardClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Ela lê o negócio",
    text: "O cliente manda o link do Instagram, do site ou do cardápio. A IA lê produto, preço, foto e identidade visual.",
  },
  {
    title: "Ela cria",
    text: "Artes com a foto do celular do cliente, vídeos, legendas e posts prontos para publicar.",
  },
  {
    title: "Ela publica e sobe campanha",
    text: "Posts publicados e campanhas montadas no Instagram e no Facebook, com a sua marca e o seu pixel.",
  },
  {
    title: "Ela otimiza sozinha",
    text: "Pausa o criativo que não vende, sobe o que está vendendo e acompanha o custo por resultado sem você pedir.",
  },
];

type Message = { from: "ia" | "cliente"; time: string; text: React.ReactNode };

const CHAT: Message[] = [
  {
    from: "ia",
    time: "08:12",
    text: (
      <>
        Bom dia! Subi 3 artes novas e a campanha do hambúrguer já está no ar. Ontem
        foram <b>18 pedidos</b> a <b>R$5,90</b> cada.
      </>
    ),
  },
  { from: "cliente", time: "08:14", text: "Perfeito. Pode aumentar o orçamento em 20%?" },
  {
    from: "ia",
    time: "08:15",
    text: "Feito. Pausei o criativo que estava caro e programei os posts da semana. Te mando o resumo amanhã.",
  },
  { from: "cliente", time: "08:16", text: "Fechou. E o relatório do mês?" },
  {
    from: "ia",
    time: "08:17",
    text: (
      <>
        Já está pronto: <b>R$18.420</b> em vendas rastreadas no mês, com R$2.960 de
        anúncio. Enviei para o cliente.
      </>
    ),
  },
];

// Conversa de exemplo no visual do WhatsApp (ilustrativa, montada em HTML)
function WhatsAppPhone() {
  return (
    <figure className="mx-auto w-[290px] sm:w-[320px]">
      <div className="rounded-[44px] border border-white/[0.16] bg-[#0a0a0e] p-2.5 shadow-[0_50px_100px_rgba(0,0,0,0.65),0_0_70px_rgba(79,78,188,0.25)]">
        <div className="relative flex aspect-[9/16.4] flex-col overflow-hidden rounded-[36px] bg-[#0b141a] text-left">
          <span aria-hidden className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-[#0a0a0e]" />

          <div className="flex items-center gap-2.5 border-b border-white/5 bg-[#1f2c34] px-3.5 pb-2.5 pt-10">
            <span className="grid size-[34px] place-items-center rounded-full bg-gradient-to-br from-[#8587ff] to-[#4f4ebc] text-sm font-bold text-[#0b0b12]">
              M
            </span>
            <span className="leading-tight">
              <b className="block text-[13px] font-semibold text-[#e9edef]">Automatize</b>
              <span className="text-[10.5px] text-[#8696a0]">Gestor da sua conta · online</span>
            </span>
            <MoreVertical aria-hidden className="ml-auto size-4 text-[#8696a0]" />
          </div>

          {/* min-h-0 + justify-end: se faltar altura, as mensagens antigas somem por cima, como num chat */}
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-[7px] overflow-hidden px-2.5 py-3">
            <span className="self-center rounded-md bg-[#182229] px-2.5 py-0.5 text-[10px] text-[#8696a0]">Hoje</span>
            {CHAT.map((m) => (
              <p
                key={m.time}
                className={cn(
                  "relative max-w-[88%] rounded-[9px] px-2.5 pb-4 pt-[7px] text-[11.5px] leading-[1.45] text-[#e9edef] [&_b]:font-semibold [&_b]:text-white",
                  m.from === "ia"
                    ? "self-start rounded-tl-[2px] bg-[#202c33]"
                    : "self-end rounded-tr-[2px] bg-[#005c4b]",
                )}
              >
                {m.text}
                <span
                  className={cn(
                    "absolute bottom-1 right-2 text-[9px]",
                    m.from === "ia" ? "text-[#8696a0]" : "text-[#a7d9cf]",
                  )}
                >
                  {m.time}
                  {m.from === "cliente" && " ✓✓"}
                </span>
              </p>
            ))}
          </div>

          <div className="mx-2 mb-2.5 flex items-center justify-between rounded-full bg-[#202c33] px-3 py-2 text-[11px] text-[#8696a0]">
            Mensagem
            <span className="grid size-6 place-items-center rounded-full bg-[#00a884] text-[#0b141a]">
              <SendHorizontal aria-hidden className="size-3" />
            </span>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[13px] text-[#9c9caa]">
        O cliente fala com a IA. Você só acompanha.
      </figcaption>
    </figure>
  );
}

// A máquina por dentro
export function AgenciasMachine() {
  return (
    <section
      className="py-20 sm:py-[6.875rem]"
      style={{ background: "radial-gradient(700px 420px at 80% 30%, rgba(79,78,188,.18), transparent 65%), #08080a" }}
    >
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="A máquina por dentro"
            title={
              <>
                O cliente manda o Instagram.
                <br />A máquina devolve a operação.
              </>
            }
            lead="É esse o nível de trabalho manual que sobra para a sua equipe."
          />
        </Reveal>

        <div className="mt-12 grid items-center gap-14 lg:mt-[3.75rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[4.375rem]">
          <div className="flex flex-col gap-3.5">
            <ol className="flex flex-col gap-3.5">
              {STEPS.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05}>
                  <li className={cn(cardClass, "grid grid-cols-[44px_1fr] gap-4 rounded-[18px] p-5 sm:grid-cols-[52px_1fr] sm:gap-5 sm:p-6")}>
                    <span className="grid size-11 place-items-center rounded-[14px] border border-[#8587ff]/35 bg-[#4f4ebc]/20 text-[17px] font-bold text-[#cfcfff] sm:size-[52px]">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="mb-1.5 text-lg font-bold">{step.title}</h3>
                      <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal>
              <p className="rounded-[18px] border border-[#00bb7f]/25 bg-[#00bb7f]/[0.06] p-5 text-[15px] leading-relaxed text-[#c9c9d4] sm:p-6">
                <b className="font-semibold text-white">O cliente conversa com uma IA no WhatsApp.</b>{" "}
                A sua equipe entra só para acompanhar. Um CS dá conta de mais de 100
                clientes, e é por isso que 500 clientes cabem em duas pessoas de
                suporte.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <WhatsAppPhone />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
