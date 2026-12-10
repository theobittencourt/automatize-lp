import type { Metadata } from "next";

import { LeadModalProvider } from "@/components/vsl/lead-modal";
import { VslGate, VslGateProvider } from "@/components/vsl/vsl-gate";
import { Em } from "@/components/vsl/ui";
import {
  FinalEm,
  VslFaq,
  VslFinalCta,
  VslFit,
  VslFooter,
  VslHeader,
  VslTopbar,
} from "@/components/vsl/sections";
import {
  IMPLEMENTACAO_FORM_TITLE_ID,
  ImplementacaoLeadForm,
} from "@/components/implementacao/implementacao-lead-form";
import {
  ImplementacaoHero,
  VSL_ID,
  VSL_UNLOCK_SECONDS,
} from "@/components/implementacao/implementacao-hero";
import { RestaurantesSocialProof } from "@/components/restaurantes/restaurantes-social-proof";
import { ImplementacaoProblem } from "@/components/implementacao/implementacao-problem";
import { ImplementacaoHow } from "@/components/implementacao/implementacao-how";
import { ImplementacaoResults } from "@/components/implementacao/implementacao-results";
import { ImplementacaoCompare } from "@/components/implementacao/implementacao-compare";

export const metadata: Metadata = {
  title: "Implementação Automatize | Marketing com IA para food service",
  description:
    "Receba pedidos todos os dias no seu cardápio próprio — sem agência e sem depender do iFood. Agende a sua Implementação gratuita.",
};

const FIT = {
  yes: [
    "Já tem cardápio próprio ou quer ter um (a gente ajuda a montar).",
    "Vende no delivery e quer parar de depender só de marketplace.",
    "Está disposto a investir a partir de R$20 por dia em anúncio — porque é isso que traz pedido.",
    "Quer marketing funcionando sem virar gestor de tráfego.",
    "Já se cansou de pagar agência e não saber o que está comprando.",
  ],
  no: [
    "Quer só “post bonito” para o feed, sem se importar com pedido.",
    "Não tem cardápio próprio e não quer ter.",
    "Quer resultado sem investir em mídia.",
    "Procura apenas o menor preço, não o melhor retorno.",
  ],
};

const FAQ = [
  {
    q: "Preciso entender de inteligência artificial?",
    a: "Não. Você fala com a Automatize pelo WhatsApp, como falaria com um funcionário. Ela pergunta, você responde, ela executa.",
  },
  {
    q: "Preciso ter um cardápio próprio?",
    a: "Sim. É necessário ter, ou pelo menos estar disposto a construir um juntamente com nosso apoio, para vender de forma eficiente.",
  },
  {
    q: "Serve para o meu tipo de restaurante?",
    a: "Serve para hamburgueria, pizzaria, açaiteria, japonês, marmitaria, bar e qualquer food service que queira vender mais. O que muda é o cardápio e a oferta; o motor é o mesmo.",
  },
  {
    q: "Vocês fazem o meu cardápio?",
    a: "A gente ajuda a montar e a otimizar o cardápio dentro da plataforma, com fotos e artes. O sistema de pedidos pode continuar o que você já usa (Anota AI, Takeat, Cardápio Web, Saipos e outros).",
  },
  {
    q: "Eu já tenho agência. Vale a pena trocar?",
    a: "Vale a pena comparar. Teste por 30 dias e compare, se não entregarmos um resultado igual ou melhor, devolvemos 100% do seu dinheiro!",
  },
  {
    q: "Quanto tempo leva para começar a rodar?",
    a: "A implementação é imediata: em menos de 24 horas você já tem posts e campanha no ar. A primeira otimização acontece nos primeiros dias.",
  },
];

// Página de VSL para restaurantes (copy: "Copy Pagina VSL - Automatize").
// Todo CTA abre o mesmo pop-up de cadastro. Tudo abaixo da VSL fica escondido
// até o vídeo chegar em 5:30 (VslGate).
export default function ImplementacaoPage() {
  return (
    <VslGateProvider videoId={VSL_ID} delaySeconds={VSL_UNLOCK_SECONDS}>
      <LeadModalProvider form={<ImplementacaoLeadForm />} titleId={IMPLEMENTACAO_FORM_TITLE_ID}>
        <VslTopbar
          items={["Implementação gratuita para restaurantes com cardápio próprio"]}
        />
        <VslHeader
          nav={[
            { label: "Como funciona", href: "#como-funciona" },
            { label: "Resultados", href: "#resultados" },
            { label: "Perguntas", href: "#perguntas" },
          ]}
          ctaShort="Agendar"
          ctaLong="Agendar Implementação"
        />
        <main>
          <ImplementacaoHero />
          <VslGate>
            {/* Seção 02: o Docs pede a mesma prova social da /black e da /restaurantes */}
            <RestaurantesSocialProof />
            <ImplementacaoProblem />
            <ImplementacaoHow />
            <ImplementacaoResults />
            <ImplementacaoCompare />
            <VslFit
              eyebrow="Para quem é"
              title={
                <>
                  A <Em>Implementação</Em> é...
                </>
              }
              yesTitle="Para você que"
              yes={FIT.yes}
              no={FIT.no}
            />
            <VslFaq
              eyebrow="Perguntas frequentes"
              title={
                <>
                  Tudo o que você precisa saber
                  <br className="hidden sm:block" /> antes de <Em>agendar</Em>.
                </>
              }
              items={FAQ}
              asideTitle="Ainda com dúvida?"
              asideText="Fale com a gente no WhatsApp ou agende a Implementação gratuita e veja a IA rodando no seu cardápio."
              asideCta="Agendar Implementação"
            />
            <VslFinalCta
              title={
                <>
                  Seu concorrente ainda está esperando o próximo post da agência. Você
                  pode estar <FinalEm>recebendo pedido</FinalEm> esta semana.
                </>
              }
              body="Preencha o formulário, escolha um horário e leve o link do seu cardápio. Em 45 minutos você vai saber exatamente o que a IA faria no seu restaurante — e quanto isso pode representar por mês."
              cta="Quero minha Implementação gratuita"
              micro="Gratuito · 45 minutos · online · sem compromisso"
            />
          </VslGate>
        </main>
        <VslGate>
          <VslFooter
            tagline="Automatize Marketing · Marketing com IA para food service"
            legal="Resultados citados são de clientes reais, do último mês, calculados sobre o valor de compra reportado pela Meta nas campanhas de venda. Não representam garantia de resultado. Cada restaurante tem cardápio, região e orçamento próprios."
          />
        </VslGate>
      </LeadModalProvider>
    </VslGateProvider>
  );
}
