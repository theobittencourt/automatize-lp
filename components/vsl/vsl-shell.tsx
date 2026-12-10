import { Instrument_Serif } from "next/font/google";

// Itálico dos destaques: substitui a IvyMode (sem arquivos no projeto), como na /restaurantes.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

// Moldura das páginas de VSL: tema escuro fixo e a fonte do itálico.
export function VslShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${instrumentSerif.variable} dark min-h-screen overflow-x-clip bg-[#08080a] font-light text-[#f4f4f6] [--font-ivy-mode:var(--font-instrument-serif),Georgia,serif]`}
    >
      {children}
    </div>
  );
}
