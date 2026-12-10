import { VslShell } from "@/components/vsl/vsl-shell";

export default function ImplementacaoLayout({ children }: { children: React.ReactNode }) {
  return <VslShell>{children}</VslShell>;
}
