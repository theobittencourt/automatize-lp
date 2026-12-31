import { Reveal } from "@/components/landing/reveal";
import { VturbPlayer } from "@/components/vsl/vturb-player";
import { VslGate } from "@/components/vsl/vsl-gate";
import { Container, Em } from "@/components/vsl/ui";
import { TrustRow } from "@/components/venda-direta/ui";
import { BRAND_NAME } from "@/components/venda-direta/brand";

// VSL vertical da venda direta (ConverteAI)
export const VSL_ID = "6b356517cdda50f58a00c79e";
// o resto da página (a oferta) abre aos 17:37, no pitch. O botão de compra
// desse momento é o da própria VTurb, que aparece no player no mesmo tempo:
// por isso não tem botão nosso logo abaixo do vídeo.
export const VSL_UNLOCK_SECONDS = 17 * 60 + 37;

const ZEROS = [
  { label: "assinatura" },
  { label: "instalação" },
  { label: "computador", note: "só WhatsApp" },
];

// Hero + VSL vertical
export function VendaDiretaHero() {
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
            Esta página foi feita pela {BRAND_NAME}, pelo WhatsApp.
            <b className="font-semibold text-white">Levou 12 minutos.</b>
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mx-auto mt-6 max-w-[940px] text-balance text-[2.15rem] font-black leading-[1.06] tracking-[-0.026em] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
            Uma agência inteira de IA a um <Em>áudio de distância</Em>.
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-[740px] text-base font-light leading-relaxed text-[#c9c9d4] sm:text-lg">
            Você pede. O <b className="font-semibold text-white">Mat e os 14 especialistas</b>{" "}
            entregam em minutos.
          </p>
        </Reveal>

        {/* VSL vertical: mais estreita que as das outras páginas */}
        <Reveal delay={0.15} className="mx-auto mt-10 max-w-[400px] sm:mt-11">
          <div className="overflow-hidden rounded-3xl border border-white/[0.14] bg-[#0d0d12] shadow-[0_40px_90px_rgba(0,0,0,0.6),0_0_90px_rgba(79,78,188,0.25)]">
            <VturbPlayer videoId={VSL_ID} vertical />
          </div>
          <p className="mx-auto mt-4 text-sm leading-normal text-[#9c9caa] sm:text-[15px]">
            Aperte o play e veja a agência entregando.
          </p>
        </Reveal>

        <VslGate>
          <Reveal delay={0.2} className="mt-8 flex flex-col items-center gap-5">
            <ul className="flex flex-wrap justify-center gap-2.5">
              {ZEROS.map((z) => (
                <li
                  key={z.label}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[13px] uppercase tracking-[0.06em] text-[#c9c9d4]"
                >
                  <b className="font-bold text-[#a685ff]">Zero</b> {z.label}
                  {z.note && <span className="normal-case tracking-normal text-[#8f8fa0]"> · {z.note}</span>}
                </li>
              ))}
            </ul>
            <TrustRow />
          </Reveal>
        </VslGate>
      </Container>
    </section>
  );
}
