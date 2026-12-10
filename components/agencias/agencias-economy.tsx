import { Reveal } from "@/components/landing/reveal";
import { Container, SectionTitle } from "@/components/vsl/ui";
import { cn } from "@/lib/utils";

const ROWS = [
  { label: "100 clientes × R$497", value: "R$49.700/mês", highlight: true },
  { label: "Equipe necessária para entregar", value: "2 CS" },
  { label: "Designer · gestor de tráfego · videomaker", value: "0" },
  { label: "Cliente de 12 meses (LTV)", value: "≈ R$6 mil" },
];

const PRICES = [
  { value: "R$800", text: "O cliente que só fecha por esse preço agora tem margem." },
  { value: "R$1.500", text: "O que a maioria da carteira paga, antecipando três meses." },
  { value: "R$3 mil", text: "O cliente maior paga por uma entrega maior. Sem perder o negócio.", top: true },
];

// A economia (a conta da agência)
export function AgenciasEconomy() {
  return (
    <section id="conta" className="bg-[#08080a] py-20 sm:py-[6.875rem]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="A economia"
            title={
              <>
                Com a máquina rodando, quem define
                <br className="hidden sm:block" /> o preço é você.
              </>
            }
            lead="A entrega fica barata. A margem deixa de depender de quantas pessoas você contrata."
          />
        </Reveal>

        <div className="mt-12 max-w-[720px]">
          <Reveal>
            <dl className="overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0d0d12]">
              {ROWS.map((r) => (
                <div
                  key={r.label}
                  className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 last:border-b-0 sm:px-6"
                >
                  <dt className="text-[14.5px] text-[#a9a9b8]">{r.label}</dt>
                  <dd
                    className={cn(
                      "shrink-0 text-right font-bold",
                      r.highlight ? "text-lg text-[#8587ff] sm:text-xl" : "text-[15px] text-white",
                    )}
                  >
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {PRICES.map((p, i) => (
              <Reveal key={p.value} delay={i * 0.06}>
                <div
                  className={cn(
                    "h-full rounded-[16px] border p-5",
                    p.top ? "border-[#00bb7f]/30 bg-[#00bb7f]/[0.06]" : "border-white/[0.08] bg-[#0d0d12]",
                  )}
                >
                  <p className="text-xl font-black text-white">{p.value}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#a9a9b8]">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-8 text-base leading-relaxed text-[#c9c9d4] sm:text-lg">
              Você deixa de vender hora de designer e videomaker. Passa a vender uma
              tecnologia que gera resultado para o seu cliente.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
