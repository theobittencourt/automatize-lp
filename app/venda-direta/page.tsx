import type { Metadata } from "next";

import { Highlight } from "@/components/landing/highlight";
import { CheckoutProvider } from "@/components/vsl/lead-modal";
import { VslGate, VslGateProvider } from "@/components/vsl/vsl-gate";
import { Em } from "@/components/vsl/ui";
import { VslCompare, VslFaq, VslFooter, VslHeader, VslTopbar } from "@/components/vsl/sections";
import { RestaurantesSocialProof } from "@/components/restaurantes/restaurantes-social-proof";
import { CHECKOUT_URL, CTA_LABEL } from "@/components/venda-direta/ui";
import { VendaDiretaHero, VSL_ID, VSL_UNLOCK_SECONDS } from "@/components/venda-direta/venda-direta-hero";
import { VendaDiretaDeliveries } from "@/components/venda-direta/venda-direta-deliveries";
import {
  VendaDiretaLinhaDireta,
  VendaDiretaPains,
  VendaDiretaThreeTeams,
} from "@/components/venda-direta/venda-direta-meio";
import {
  VendaDiretaAgency,
  VendaDiretaExtras,
  VendaDiretaSixTeams,
} from "@/components/venda-direta/venda-direta-teams";
import {
  VendaDiretaFounder,
  VendaDiretaGuarantee,
  VendaDiretaOffer,
  VendaDiretaTwoPaths,
} from "@/components/venda-direta/venda-direta-offer";
import { VendaDiretaArchive } from "@/components/venda-direta/venda-direta-archive";

export const metadata: Metadata = {
  title: "Automatize | Uma agência inteira de IA a um áudio de distância",
  description:
    "Você pede pelo WhatsApp e o Mat e os 14 especialistas entregam em minutos: anúncio, arte, vídeo e conteúdo. Zero assinatura, zero instalação, zero computador. 7 dias de garantia.",
};

const COMPARE = {
  columns: ["Agência", "Curso", "IA solta", "Automatize"],
  rows: [
    { label: "Quem faz o trabalho", values: ["O time deles", "Você", "Você, juntando tudo", "A máquina"] },
    { label: "Quanto tempo leva", values: ["Semanas, com fila", "Meses estudando", "Horas em cada ferramenta", "Minutos"] },
    { label: "Quanto custa", values: ["A partir de R$ 3 mil por mês", "Paga e ainda faz tudo", "Várias assinaturas", "Menos de R$ 1,50 por dia"] },
    { label: "Precisa instalar", values: ["—", "—", "Sim, agentes e ferramentas", "Não, a Linha Direta"] },
    { label: "Precisa de computador", values: ["—", "Sim", "Sim", "Não, só o WhatsApp"] },
    { label: "Sobe a sua campanha", values: ["Sim, no tempo deles", "Não", "Não", "Sim, pela conversa"] },
    { label: "Fidelidade", values: ["Sim, geralmente 12 meses", "—", "Contratos de ferramenta", "Sem fidelidade"] },
    { label: "Quando começa no ar", values: ["Dias", "Sempre", "Depois de instalar", "Em menos de 24h"] },
    { label: "Lembra do que você aprovou", values: ["Depende de quem atende", "Não", "Não", "Sim, a Memória da Marca"] },
    { label: "Fica com você", values: ["Enquanto você paga", "O certificado", "Os arquivos soltos", "Tudo o que a agência fez"] },
  ],
};

// TODO: as respostas não vieram no protótipo; foram escritas a partir do resto
// da página. Revisar antes de subir.
const FAQ = [
  {
    q: "Como eu começo?",
    a: "Você garante o acesso aqui na página e recebe a Linha Direta no seu WhatsApp. Manda o primeiro comando, uma arte, um anúncio ou um post, e a agência começa.",
  },
  {
    q: "Tenho que pagar mais alguma coisa?",
    a: "Nenhum plano de terceiro: sem assinatura de ferramenta por fora e sem gente no meio. Se quiser anunciar, a verba dos anúncios é sua e vai direto para a Meta.",
  },
  {
    q: "Preciso de computador?",
    a: "Não. Tudo acontece no WhatsApp, pelo celular.",
  },
  {
    q: "Preciso instalar algo?",
    a: "Não. Você fala direto com a IA na Linha Direta, sem instalar nada.",
  },
  {
    q: "E se eu comprar e travar?",
    a: "Você pergunta na própria conversa e o suporte responde na hora, 24/7.",
  },
  {
    q: "Funciona pro meu nicho?",
    a: "Funciona para qualquer negócio. O Arquivo do que Funciona tem anúncios, roteiros, ofertas e artes organizados por nicho, e a Memória da Marca adapta cada peça ao seu.",
  },
  {
    q: "Atende no meu WhatsApp ou no da minha agência?",
    a: "No seu WhatsApp. Você conversa com a Linha Direta como conversa com qualquer contato.",
  },
  {
    q: "Preciso aparecer nos vídeos?",
    a: "Não. O time de vídeo monta o vídeo com você ou sem você aparecer. Você pode mandar só a voz, ou nem isso.",
  },
  {
    q: "Eu preciso saber marketing?",
    a: "Não. Você diz o que quer divulgar; o time pesquisa, escreve, cria, anuncia e te diz o que mudar.",
  },
  {
    q: "Então eu não faço nada?",
    a: "Você manda o comando e aprova. O resto é com a agência.",
  },
  {
    q: "Posso cancelar quando quiser?",
    a: "Sim, sem fidelidade. E nos primeiros 7 dias, se não for tudo o que você viu aqui, você pede o seu dinheiro de volta.",
  },
];

// Página de venda direta (protótipo: Drive "Automatize_Pagina_AgencyMachine").
// Todo CTA vai para o checkout. Se a VSL tiver trava (VSL_ID e
// VSL_UNLOCK_SECONDS), tudo dentro de <VslGate> só aparece no tempo dela.
export default function VendaDiretaPage() {
  const page = (
    <CheckoutProvider href={CHECKOUT_URL}>
      <VslTopbar items={["Uma agência inteira. Por comando.", "Zero assinatura · zero instalação · zero computador"]} />
      <VslHeader
        nav={[
          { label: "Os times", href: "#times" },
          { label: "Comparação", href: "#comparacao" },
          { label: "Oferta", href: "#oferta" },
          { label: "Perguntas", href: "#perguntas" },
        ]}
        ctaShort="Quero"
        ctaLong={CTA_LABEL}
      />
      <main>
        <VendaDiretaHero />
        <VslGate>
          <RestaurantesSocialProof
            title={
              <>
                Mais de <Highlight>5 mil pessoas</Highlight> já comandam a Automatize pelo WhatsApp
              </>
            }
            text={
              <>
                Histórias reais de clientes, contadas por eles. São resultados deles,
                não uma promessa de ganho.
              </>
            }
          />
          <VendaDiretaDeliveries />
          <VendaDiretaPains />
          <VendaDiretaLinhaDireta />
          <VendaDiretaThreeTeams />
          <VendaDiretaAgency />
          <VendaDiretaSixTeams />
          <VendaDiretaExtras />
          <VslCompare
            id="comparacao"
            eyebrow="Comparação"
            title={
              <>
                <Em>Lado a lado</Em>.
              </>
            }
            columns={COMPARE.columns}
            rows={COMPARE.rows}
            ours={3}
          />
          <VendaDiretaOffer />
          <VslTopbar items={["Bônus", "O Arquivo do que Funciona"]} />
          <VendaDiretaArchive />
          <VendaDiretaGuarantee />
          <VendaDiretaFounder />
          <VslFaq
            eyebrow="FAQ"
            title="Perguntas frequentes"
            items={FAQ}
            asideTitle="Ficou com alguma dúvida?"
            asideText="Você tem 7 dias para testar do lado de dentro. Se não for tudo o que viu aqui, pede o dinheiro de volta."
            asideCta={CTA_LABEL}
          />
          <VendaDiretaTwoPaths />
        </VslGate>
      </main>
      <VslGate>
        <VslFooter
          tagline="Automatize Marketing · Uma agência inteira de IA no seu WhatsApp"
          legal="Automatize é um produto independente. Este site não é afiliado à Meta. WhatsApp é marca da Meta. Resultados citados são de clientes reais e não representam garantia de resultado."
        />
      </VslGate>
    </CheckoutProvider>
  );

  // sem VSL (ou sem tempo de trava) a página aparece inteira
  if (!VSL_ID || VSL_UNLOCK_SECONDS === null) return page;
  return (
    <VslGateProvider videoId={VSL_ID} delaySeconds={VSL_UNLOCK_SECONDS}>
      {page}
    </VslGateProvider>
  );
}
