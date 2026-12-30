"use client";

import { createContext, useCallback, useContext, useRef } from "react";
import { X } from "lucide-react";

import { ctaClass } from "@/components/vsl/ui";

// Pop-up de cadastro das páginas de VSL: qualquer CTA da página abre o mesmo
// <dialog>. O conteúdo (o formulário de cada página) entra por `form`.

const LeadModalContext = createContext<() => void>(() => {});

export function LeadModalProvider({
  form,
  titleId,
  children,
}: {
  form: React.ReactNode;
  // id do título dentro do form, para o leitor de tela anunciar o pop-up
  titleId: string;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = useCallback(() => dialogRef.current?.showModal(), []);
  const close = () => dialogRef.current?.close();

  return (
    <LeadModalContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // clique no fundo escuro (fora do conteúdo) fecha
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[640px] overflow-y-auto rounded-3xl border border-white/[0.14] bg-[#0d0d12] p-0 font-light text-white shadow-[0_40px_120px_rgba(0,0,0,0.7)] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-6 sm:p-10">
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/10 text-[#9c9caa] transition-colors hover:text-white"
          >
            <X className="size-4" />
          </button>
          {form}
        </div>
      </dialog>
    </LeadModalContext.Provider>
  );
}

// Venda direta: não tem formulário, o mesmo botão leva ao checkout. Leva junto
// os parâmetros da página (utm_source etc.) para a venda ficar atribuída ao
// anúncio. Um href "#id" só rola até a seção (útil enquanto não há checkout).
export function CheckoutProvider({ href, children }: { href: string; children: React.ReactNode }) {
  const go = useCallback(() => {
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const url = new URL(href, window.location.href);
    new URLSearchParams(window.location.search).forEach((value, key) => {
      // "vsl" é só o atalho de teste da trava (?vsl=liberada), não vai pro checkout
      if (key !== "vsl" && !url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    // Pixel da Meta (se a página tiver): avisa que o lead foi para o checkout e
    // espera um instante para o evento sair antes de trocar de página.
    const fbq = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === "function") {
      fbq("track", "InitiateCheckout");
      window.setTimeout(() => window.location.assign(url.toString()), 300);
      return;
    }
    window.location.assign(url.toString());
  }, [href]);

  return <LeadModalContext.Provider value={go}>{children}</LeadModalContext.Provider>;
}

// Botão de CTA da página: abre o pop-up de cadastro ou, na venda direta, vai
// para o checkout (depende do provider em volta).
export function OpenLeadModalButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const open = useContext(LeadModalContext);
  return (
    <button type="button" onClick={open} className={className ?? ctaClass}>
      {children}
    </button>
  );
}
