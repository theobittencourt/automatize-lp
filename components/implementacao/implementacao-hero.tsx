import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { VturbPlayer } from "@/components/vsl/vturb-player";
import { VslGate } from "@/components/vsl/vsl-gate";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { Container, Em, Micro } from "@/components/vsl/ui";

// VSL da página de restaurantes (código no Docs da copy)
export const VSL_ID = "6b1aba75cf342520c2fd4612";
// o resto da página aparece quando o vídeo chega em 3:30
export const VSL_UNLOCK_SECONDS = 3 * 60 + 30;

// Seção 01 · hero + VSL
export function ImplementacaoHero() {
  return (
    <section
      className="relative overflow-hidden pb-16 pt-12 sm:pb-[4.5rem] sm:pt-14"
      style={{
        background:
          "radial-gradient(900px 520px at 18% 8%, rgba(79,78,188,.30), transparent 65%), radial-gradient(760px 520px at 88% 30%, rgba(166,133,255,.14), transparent 60%), #08080a",
      }}
    >
      <Container className="text-center">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#8587ff]/35 bg-[#4f4ebc]/15 px-3.5 py-2 text-xs tracking-[0.04em] text-[#cfcfff]">
            <span aria-hidden className="size-[7px] rounded-full bg-[#00bb7f] shadow-[0_0_10px_#00bb7f]" />
            Implementação gratuita · 45 minutos · online
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mx-auto mt-6 max-w-[940px] text-balance text-[2.15rem] font-black leading-[1.06] tracking-[-0.026em] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
            Receba <Em>pedidos</Em> todos os dias no seu cardápio próprio — sem
            agência e sem depender do iFood.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[740px] text-base font-light leading-relaxed text-[#c9c9d4] sm:text-lg">
            A Automatize é a inteligência artificial que cria, publica e otimiza
            todo o marketing do seu restaurante: a arte, vídeos, os posts e as
            campanhas de Tráfego. Você define o orçamento. Ela traz os pedidos.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-10 max-w-[920px] sm:mt-11">
          <div className="overflow-hidden rounded-3xl border border-white/[0.14] bg-[#0d0d12] shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
            <VturbPlayer videoId={VSL_ID} />
          </div>
          <p className="mx-auto mt-4 max-w-[640px] text-sm leading-normal text-[#9c9caa] sm:text-[15px]">
            Assista à demonstração e veja o que a IA faz com o cardápio de um
            restaurante real.
          </p>
        </Reveal>

        <VslGate>
          <Reveal delay={0.2} className="mt-8 flex flex-col items-center gap-4">
            <OpenLeadModalButton>
              Quero Implementar na minha Operação
              <ArrowRight className="size-4 shrink-0" />
            </OpenLeadModalButton>
            <Micro>Gratuito · 45 minutos · online · sem compromisso</Micro>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-[13.5px] text-[#9c9caa]">
              <span aria-hidden className="tracking-[2px] text-[#ffc94d]">★★★★★</span>
              Queens, Duzeca e Devon já operam com a IA
            </p>
          </Reveal>
        </VslGate>
      </Container>
    </section>
  );
}
