import type { Metadata } from "next";

import { LeadModalProvider } from "@/components/vsl/lead-modal";
import { VslGate, VslGateProvider } from "@/components/vsl/vsl-gate";
import {
  FinalEm,
  VslFaq,
  VslFinalCta,
  VslFit,
  VslFooter,
  VslHeader,
  VslTopbar,
} from "@/components/vsl/sections";
import { AGENCIAS_FORM_TITLE_ID, AgenciasLeadForm } from "@/components/agencias/agencias-lead-form";
import { AgenciasHero, VSL_ID, VSL_UNLOCK_SECONDS } from "@/components/agencias/agencias-hero";
import { AgenciasOffer } from "@/components/agencias/agencias-offer";
import { AgenciasMachine } from "@/components/agencias/agencias-machine";
import { AgenciasProof } from "@/components/agencias/agencias-proof";
import { AgenciasEconomy } from "@/components/agencias/agencias-economy";
import { AgenciasNextSteps } from "@/components/agencias/agencias-next-steps";
import { RestaurantesSocialProof } from "@/components/restaurantes/restaurantes-social-proof";

export const metadata: Metadata = {
  title: "Automatize para Agências | A máquina que atende 500 clientes com 5 pessoas",
  description:
    "A Automatize faz a entrega inteira da sua agência com a sua marca: criativo, tráfego, landing page, suporte e otimização. Aplique para a primeira turma.",
};

const FIT = {
  yes: [
    "Já tem clientes ativos e quer aumentar a margem sem aumentar a folha.",
    "Perde negócio no preço porque a entrega custa caro.",
    "É o gargalo da operação: nada sai sem você revisar.",
    "Quer provar resultado ao cliente e parar de ouvir “não vi retorno”.",
    "Vende tráfego, site ou social e quer um produto maior para a base.",
  ],
  no: [
    "Ainda está aprendendo a fazer a primeira venda.",
    "Quer comprar um software e deixar rodando sozinho, sem vender.",
    "Prefere continuar vendendo hora de designer e brigar por preço.",
    "Não tem nenhum cliente para testar a entrega.",
  ],
};

const FAQ = [
  {
    q: "Isso é um software ou é a operação pronta?",
    a: "É a operação pronta: tecnologia, entrega e comercial montados na sua agência. Você não compra acesso e monta sozinho.",
  },
  {
    q: "Preciso ter equipe de entrega?",
    a: "Não. Você precisa de quem vende e de um CS para acompanhar. A entrega é feita pela máquina.",
  },
  {
    q: "A minha agência atende outro nicho. Serve?",
    a: "Serve. A Automatize nasceu no food service, que é o campo de prova mais difícil: margem apertada, marketplace comendo 20% e dono sem tempo. Clínica, academia, imobiliária e serviços rodam no mesmo motor.",
  },
  {
    q: "Eu já tentei IA e não funcionou. Por que agora seria diferente?",
    a: "Porque agente solto não entrega. O que você herda aqui são os dados: campanhas rodando, mais de 500 negócios lidos e uma biblioteca de criativos que já funcionaram.",
  },
  {
    q: "Isso substitui o que eu já vendo?",
    a: "Não. Entra na frente como produto principal ou atrás como upsell da sua base. A ideia é aumentar o tempo de casa do cliente, não trocar a sua oferta.",
  },
  {
    q: "Quanto custa o licenciamento?",
    a: "O investimento é apresentado na reunião, junto com o modelo de implementação. A página e o vídeo mostram a operação e a economia, não a tabela.",
  },
  {
    q: "Quanto tempo leva para a minha agência estar rodando?",
    a: "Depende do tamanho da operação e da agenda de implementação da turma. É por isso que a entrada é por aplicação: cada agência é implementada junto, no detalhe.",
  },
];

// Página de VSL para donos de agência (referência: pagina-agencias.html).
// Tudo abaixo da VSL fica escondido até o vídeo chegar em 5:30.
export default function AgenciasPage() {
  return (
    <VslGateProvider videoId={VSL_ID} delaySeconds={VSL_UNLOCK_SECONDS}>
      <LeadModalProvider form={<AgenciasLeadForm />} titleId={AGENCIAS_FORM_TITLE_ID}>
        <VslTopbar
          items={["Primeira turma · implementação junto com a Automatize", "Mais de 500 clientes com 5 pessoas"]}
        />
        <VslHeader
          nav={[
            { label: "O que você recebe", href: "#oferta" },
            { label: "Prova", href: "#prova" },
            { label: "A conta", href: "#conta" },
            { label: "Perguntas", href: "#perguntas" },
          ]}
          ctaShort="Aplicar"
          ctaLong="Aplicar para a reunião"
        />
        <main>
          <AgenciasHero />
          <VslGate>
            {/* mesma prova social da /implementacao e da /restaurantes (logos + depoimentos) */}
            <RestaurantesSocialProof />
            <AgenciasOffer />
            <AgenciasMachine />
            <AgenciasProof />
            <AgenciasEconomy />
            <VslFit
              eyebrow="Filtro"
              title="Essa conversa é para quem já sabe vender."
              yes={FIT.yes}
              no={FIT.no}
              note="Se você ainda não vendeu, esse não é o seu momento. Primeiro você aprende a vender. Depois a gente entra com a estrutura."
            />
            <AgenciasNextSteps />
            <VslFaq
              eyebrow="Perguntas"
              title="O que todo dono de agência pergunta antes de aplicar."
              items={FAQ}
              asideTitle="Ainda decidindo?"
              asideText="A aplicação leva dois minutos e não compromete nada. É ela que define se a reunião acontece."
              asideCta="Aplicar para a reunião"
            />
            <VslFinalCta
              title={
                <>
                  A sua agência pode continuar vendendo um serviço que você tem medo de
                  entregar. Ou pode vender <FinalEm>a máquina que entrega por você</FinalEm>.
                </>
              }
              body="Preencha a aplicação, conte como a sua agência opera hoje e a gente marca a reunião. Em 30 minutos você vê a tecnologia, os ativos e a conta."
              cta="Quero aplicar para a reunião"
              micro="Aplicação, não compra · reunião direta · primeira turma com implementação junto"
            />
          </VslGate>
        </main>
        <VslGate>
          <VslFooter
            tagline="Automatize Marketing · Tecnologia de marketing com IA para agências"
            legal="Resultados citados são da operação da Automatize, calculados sobre o valor de compra reportado pela Meta nas campanhas de venda. Não representam garantia de resultado. Cada agência tem carteira, nicho e orçamento próprios."
          />
        </VslGate>
      </LeadModalProvider>
    </VslGateProvider>
  );
}
