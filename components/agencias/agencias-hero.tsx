import { ArrowRight, Lock } from "lucide-react";

import { Reveal } from "@/components/landing/reveal";
import { VturbPlayer } from "@/components/vsl/vturb-player";
import { OpenLeadModalButton } from "@/components/vsl/lead-modal";
import { VslGate, VslLockedOnly } from "@/components/vsl/vsl-gate";
import { Container, Em, Micro } from "@/components/vsl/ui";

// VSL da página de agências (código enviado no WhatsApp)
export const VSL_ID = "6b1adfae6623f12aa4764585";
// a oferta, os ativos e a conta abrem quando o vídeo chega em 5:30
export const VSL_UNLOCK_SECONDS = 5 * 60 + 30;

// Hero + VSL
export function AgenciasHero() {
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
            Para donos de agência · qualquer nicho
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mx-auto mt-6 max-w-[940px] text-balance text-[2.15rem] font-black leading-[1.06] tracking-[-0.026em] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
            A máquina que atende <Em>500 clientes com 5 pessoas</Em>. Agora dentro da
            sua agência.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[740px] text-base font-light leading-relaxed text-[#c9c9d4] sm:text-lg">
            A Automatize é o sistema de inteligência artificial que faz a entrega
            inteira com a sua marca: criativo, tráfego, landing page, suporte e
            otimização. Você continua dono da venda e da margem. Sem designer, sem
            gestor de tráfego, sem videomaker.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-10 max-w-[920px] sm:mt-11">
          <div className="overflow-hidden rounded-3xl border border-white/[0.14] bg-[#0d0d12] shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
            <VturbPlayer videoId={VSL_ID} />
          </div>
          <p className="mx-auto mt-4 max-w-[640px] text-sm leading-normal text-[#9c9caa] sm:text-[15px]">
            Assista e veja como a máquina funciona por dentro, o que você herda e a
            economia que ela gera na sua operação.
          </p>
        </Reveal>

        {/* aviso que some quando a página libera */}
        <VslLockedOnly>
          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-[#c9c9d4]">
              <Lock aria-hidden className="size-3.5 text-[#a685ff]" />
              Página completa liberada aos <b className="font-semibold text-white">5:30</b>
            </p>
            <p className="max-w-[460px] text-[13px] leading-relaxed text-[#8f8fa0]">
              A oferta, os ativos e a conta da agência abrem quando você chega na parte
              da oferta do vídeo.
            </p>
          </div>
        </VslLockedOnly>

        {/* CTA abaixo da VSL, no padrão da /implementacao (aparece junto com a página) */}
        <VslGate>
          <Reveal delay={0.2} className="mt-8 flex flex-col items-center gap-4">
            <OpenLeadModalButton>
              Quero aplicar para a reunião
              <ArrowRight className="size-4 shrink-0" />
            </OpenLeadModalButton>
            <Micro>Aplicação, não compra · reunião direta · primeira turma</Micro>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-[13.5px] text-[#9c9caa]">
              <span aria-hidden className="tracking-[2px] text-[#ffc94d]">★★★★★</span>
              Mais de 500 clientes ativos rodando na máquina
            </p>
          </Reveal>
        </VslGate>
      </Container>
    </section>
  );
}
