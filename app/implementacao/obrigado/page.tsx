import type { Metadata } from "next";

import { Em } from "@/components/vsl/ui";
import { VslThankYou } from "@/components/vsl/thank-you";

export const metadata: Metadata = {
  title: "Implementação reservada | Automatize",
  // página de conversão: não precisa aparecer no Google
  robots: { index: false, follow: false },
};

export default function ImplementacaoObrigadoPage() {
  return (
    <VslThankYou
      title={
        <>
          Pronto. Sua <Em>Implementação</Em> está reservada.
        </>
      }
      text="Nos próximos minutos você receberá uma mensagem no WhatsApp para confirmar o horário. Enquanto isso, separe o link do seu cardápio e deixe o horário separado para que possamos seguir."
      backHref="/implementacao"
    />
  );
}
