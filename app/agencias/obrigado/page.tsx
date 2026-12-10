import type { Metadata } from "next";

import { Em } from "@/components/vsl/ui";
import { VslThankYou } from "@/components/vsl/thank-you";

export const metadata: Metadata = {
  title: "Aplicação recebida | Automatize",
  // página de conversão: não precisa aparecer no Google
  robots: { index: false, follow: false },
};

export default function AgenciasObrigadoPage() {
  return (
    <VslThankYou
      title={
        <>
          <Em>Aplicação</Em> recebida.
        </>
      }
      text="Nos próximos minutos você recebe uma mensagem no WhatsApp para confirmar o horário. Enquanto isso, separe o número de clientes ativos e o seu nicho principal: é com isso que a gente monta a demonstração."
      backHref="/agencias"
    />
  );
}
