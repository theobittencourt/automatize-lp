import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

// Página de obrigado dos formulários das VSLs. Fica em rota própria para dar
// pra medir a conversão (pixel / GA) pela URL.
export function VslThankYou({
  title,
  text,
  backHref,
}: {
  title: React.ReactNode;
  text: string;
  backHref: string;
}) {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center"
      style={{ background: "radial-gradient(800px 460px at 50% 10%, rgba(79,78,188,.28), transparent 65%), #08080a" }}
    >
      <Link href="/" className="mb-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-footer-trimmed.png" alt="Automatize" className="h-7 w-auto" />
      </Link>

      <div className="w-full max-w-[620px] rounded-[28px] border border-white/10 bg-gradient-to-b from-[#121218] to-[#0b0b0f] px-6 py-12 shadow-[0_40px_120px_rgba(0,0,0,0.6)] sm:px-12">
        <span className="mx-auto mb-6 grid size-14 place-items-center rounded-full border border-[#00bb7f]/40 bg-[#00bb7f]/10 text-[#00bb7f]">
          <CheckCircle2 aria-hidden className="size-7" />
        </span>
        <h1 className="text-balance text-[1.9rem] font-black leading-tight tracking-[-0.02em] sm:text-[2.4rem]">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-[480px] text-base font-light leading-relaxed text-[#c9c9d4]">{text}</p>
      </div>

      <Link href={backHref} className="mt-8 text-sm text-[#9c9caa] transition-colors hover:text-white">
        ← Voltar para a página
      </Link>
    </main>
  );
}
