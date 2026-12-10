import { Reveal } from "@/components/landing/reveal";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { Container, SectionTitle, cardClass } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    title: "A oferta pronta, com o nosso case",
    text: "Você recebe a oferta que a gente vende, com o nosso case e os nossos números, para usar à vontade na prospecção. Sem inventar posicionamento nem escrever proposta do zero.",
  },
  {
    title: "A entrega completa, com a sua marca",
    text: "Criativo em arte e vídeo, campanhas no Instagram e no Facebook, landing page e suporte. Sem contratar designer, editor, videomaker ou gestor de tráfego.",
  },
  {
    title: "O comercial montado",
    text: "CRM, disparo de mensagem, treinamento comercial e treinamento de vendas. E o lead broker: você compra o lead pronto e entra direto no seu processo.",
  },
  {
    title: "O sistema de demanda no WhatsApp",
    text: "Cada tarefa com prazo e registro automático. Na tela do cliente, você mostra o que o serviço gerou. É isso que segura contrato: resultado, não impressão.",
  },
  {
    title: "O encaixe na sua oferta atual",
    text: "Se você vende tráfego, site ou social, a máquina entra na frente como produto principal ou atrás como upsell da sua base. O cliente fica mais tempo porque a entrega é maior.",
  },
];

function StepNumber({ n }: { n: number }) {
  return (
    <span className="mb-5 grid size-9 place-items-center rounded-[10px] border border-[#8587ff]/35 bg-[#4f4ebc]/20 text-sm font-bold text-[#cfcfff]">
      {n}
    </span>
  );
}

// A oferta: cinco coisas que chegam junto com a máquina
export function AgenciasOffer() {
  const last = ITEMS[ITEMS.length - 1];

  return (
    <section id="oferta" className="bg-[#08080a] py-20 sm:py-[6.5rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="A oferta"
            title="Cinco coisas chegam junto com a máquina."
            lead="Não é um acesso solto para você montar sozinho. É a operação que a gente já roda, entregue montada na sua agência."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
          {ITEMS.slice(0, -1).map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.06}>
              <article className={cn(cardClass, "h-full p-7")}>
                <StepNumber n={i + 1} />
                <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{item.text}</p>
              </article>
            </Reveal>
          ))}

          <Reveal className="md:col-span-2">
            <article className={cn(cardClass, "grid items-center gap-6 p-7 md:grid-cols-[1fr_auto] md:gap-10")}>
              <div>
                <StepNumber n={ITEMS.length} />
                <h3 className="mb-2 text-lg font-bold">{last.title}</h3>
                <p className="text-[15px] leading-relaxed text-[#a9a9b8]">{last.text}</p>
              </div>
              <OpenLeadModalButton className="cursor-pointer rounded-xl border border-white/[0.14] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#8587ff]/60 hover:bg-[#4f4ebc]/15">
                Quero aplicar →
              </OpenLeadModalButton>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
