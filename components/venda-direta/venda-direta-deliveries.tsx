import { CalendarDays, Clapperboard, ImageIcon, Megaphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { Container, Em, SectionTitle, cardClass } from "@/components/vsl/ui";
import { BuyButton, IconBadge, MockPanel, MockRow, Status } from "@/components/venda-direta/ui";
import { cn } from "@/lib/utils";

// Mini-telas ilustrativas de cada entrega

function AdDemo() {
  return (
    <MockPanel className="flex flex-col gap-3">
      <p className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-[#1a1a24] px-3 py-2 text-left">
        <b className="block font-semibold text-white">Subi a campanha. Posso publicar?</b>
        <span className="text-[12px] text-[#a685ff]">você: Pode.</span>
      </p>
      <div>
        <MockRow label="Campanha" value="No ar" done />
        <MockRow label="Público · Criativos · Orçamento" value="✓" />
      </div>
    </MockPanel>
  );
}

function VideoDemo() {
  return (
    <MockPanel className="flex flex-col gap-3">
      <div className="grid grid-cols-[72px_1fr] gap-3">
        <span className="aspect-[9/14] rounded-lg bg-[repeating-linear-gradient(135deg,#15151d_0_8px,#101017_8px_16px)]" />
        <div className="flex flex-col justify-center gap-2">
          <span className="h-2 w-2/3 rounded bg-white/10" />
          <span className="h-2 w-full rounded bg-white/10" />
          <span className="h-2 w-4/5 rounded bg-white/10" />
          <span className="mt-1 h-6 w-3/5 rounded-md bg-gradient-to-r from-[#8587ff] to-[#4f4ebc]" />
        </div>
      </div>
      <MockRow label="Corte · Legenda · Trilha" value="Pronto" done />
    </MockPanel>
  );
}

// mesmas imagens do antes/depois da /implementacao
function ArtDemo() {
  return (
    <div aria-hidden className="grid grid-cols-2 gap-3">
      {[
        { src: "/images/implementacao/foto-celular.webp", label: "Foto do cliente" },
        { src: "/images/implementacao/arte-ia.webp", label: "Arte criada pela IA" },
      ].map((img) => (
        <div key={img.label} className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt=""
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl border border-white/[0.08] object-cover"
          />
          <span className="absolute bottom-2 left-2 rounded-md border border-white/[0.08] bg-[#06060a]/75 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-[#d9d8ea]">
            {img.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function WeekDemo() {
  const days = [
    { day: "Seg", status: "agendado" },
    { day: "Ter", status: "agendado" },
    { day: "Qua", status: "agendado" },
    { day: "Qui", status: "escrevendo" },
  ];
  return (
    <MockPanel className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2 min-[480px]:grid-cols-4">
        {days.map((d) => (
          <span key={d.day} className="flex h-16 flex-col justify-end rounded-lg border border-white/[0.06] bg-[#111118] p-2 text-[11px] text-[#9c9caa]">
            <b className="font-semibold text-white">{d.day}</b>
            <span className={d.status === "escrevendo" ? "text-[#b6b4ff]" : ""}>{d.status}</span>
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3">
        <span>Oferta do cliente</span>
        <Status done>Ficha pronta</Status>
      </div>
    </MockPanel>
  );
}

const ITEMS: { icon: LucideIcon; title: string; text: string; demo: React.ReactNode }[] = [
  {
    icon: Megaphone,
    title: "O anúncio no ar",
    text: "O time de tráfego monta a campanha pela conversa. Você dá o ok e nem abre o gerenciador.",
    demo: <AdDemo />,
  },
  {
    icon: Clapperboard,
    title: "O vídeo pronto",
    text: "Você grava e o editor corta, legenda e põe trilha. Ou só manda a voz. Ou nem isso: a IA monta o vídeo inteiro.",
    demo: <VideoDemo />,
  },
  {
    icon: ImageIcon,
    title: "A arte profissional",
    text: "Você manda a foto do celular. A IA devolve a imagem pronta para vender, mantendo o que é real.",
    demo: <ArtDemo />,
  },
  {
    icon: CalendarDays,
    title: "O conteúdo da semana",
    text: "Você diz o que quer divulgar. O social media escreve as legendas e agenda os posts.",
    demo: <WeekDemo />,
  },
];

// "O que sai pronto": as quatro entregas que travavam o negócio
export function VendaDiretaDeliveries() {
  return (
    <section className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="O que sai pronto"
            title={
              <>
                O que travava você agora volta <Em>pronto na conversa</Em>.
              </>
            }
            lead="Você manda o comando. A agência faz. Você aprova."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.06}>
              <article className={cn(cardClass, "flex h-full flex-col gap-6 p-7")}>
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <IconBadge icon={item.icon} />
                    <h3 className="text-lg font-bold">{item.title}</h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{item.text}</p>
                </div>
                <div className="mt-auto">{item.demo}</div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <BuyButton />
        </Reveal>
      </Container>
    </section>
  );
}
