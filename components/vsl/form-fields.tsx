"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Em, ctaClass } from "@/components/vsl/ui";

// Campos dos formulários de cadastro das páginas de VSL.

const labelClass = "mb-2 block text-xs font-semibold tracking-[0.04em] text-[#d6d6e0]";
const inputClass =
  // text-base no mobile evita o zoom automático do iOS ao focar
  "w-full rounded-xl border border-white/[0.12] bg-[#0b0b0f] px-4 py-3 text-base font-normal text-white outline-none transition-[border-color,box-shadow] placeholder:text-[#6f6f7e] focus:border-[#8587ff] focus:ring-4 focus:ring-[#8587ff]/20 sm:text-sm";

export function FormHeader({ id, title, highlight, after, text }: {
  id: string;
  title: string;
  highlight: string;
  after?: string;
  text: string;
}) {
  return (
    <>
      <h3 id={id} className="pr-10 text-2xl font-black leading-tight tracking-[-0.02em] sm:text-[1.9rem]">
        {title} <Em>{highlight}</Em> {after}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[#b3b3c0] sm:text-[15px]">{text}</p>
    </>
  );
}

export function TextField({
  label,
  className,
  hint,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode; hint?: string }) {
  return (
    <label className={className}>
      <span className={labelClass}>{label}</span>
      <input {...input} className={inputClass} />
      {hint && <span className="mt-2 block text-xs text-[#b9b9cc]">{hint}</span>}
    </label>
  );
}

// (00) 00000-0000 enquanto a pessoa digita
function maskPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function PhoneField({ className }: { className?: string }) {
  const [phone, setPhone] = useState("");
  return (
    <TextField
      label="WhatsApp"
      className={className}
      required
      name="whatsapp"
      type="tel"
      inputMode="numeric"
      autoComplete="tel-national"
      placeholder="(00) 00000-0000"
      value={phone}
      onChange={(e) => setPhone(maskPhone(e.target.value))}
      // DDD + 8 ou 9 dígitos
      pattern="\(\d{2}\) \d{4,5}-\d{4}"
      title="Informe o WhatsApp com DDD"
    />
  );
}

export function SelectField({
  label,
  name,
  options,
  className,
}: {
  label: string;
  name: string;
  options: string[];
  className?: string;
}) {
  return (
    <label className={className}>
      <span className={labelClass}>{label}</span>
      <select
        required
        name={name}
        defaultValue=""
        // "Selecione" (vazio = inválido) fica cinza como um placeholder
        className={cn(inputClass, "appearance-none invalid:text-[#6f6f7e]")}
      >
        <option value="" disabled>
          Selecione
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

// Formulário em grade de 2 colunas que, ao enviar, leva para a página de obrigado.
export function LeadForm({
  thankYouPath,
  submitLabel,
  children,
}: {
  thankYouPath: string;
  submitLabel: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);

    // TODO: os formulários ainda NÃO enviam os dados para lugar nenhum.
    // Integrar com o CRM / webhook aqui antes de rodar tráfego nas páginas:
    // const data = Object.fromEntries(new FormData(event.currentTarget));
    // await fetch("<webhook>", { method: "POST", body: JSON.stringify(data) });

    router.push(thankYouPath);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2">
      {children}
      <div className="mt-2 flex flex-col items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={sending} className={cn(ctaClass, "w-full disabled:opacity-70")}>
          {sending ? "Enviando..." : submitLabel}
          <ArrowRight className="size-4" />
        </button>
        <p className="text-center text-xs text-[#9c9caa]">
          Seus dados ficam com a gente. Sem spam, sem ligação de robô.
        </p>
      </div>
    </form>
  );
}
