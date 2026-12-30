import { NextResponse, type NextRequest } from "next/server";

// Domínio da campanha: o mesmo código também responde em
// agenciaporcomando.com.br, comprado só para a LP de venda direta. Nele,
// qualquer rota vai para a /venda-direta (mantendo a query, com as UTMs).
//
// Só os hosts desta lista são tocados. Qualquer outro, como
// automatizemarketing.com, passa direto sem nenhuma mudança.
const CAMPAIGN_HOSTS = ["agenciaporcomando.com.br", "www.agenciaporcomando.com.br"];
const LP_PATH = "/venda-direta";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(":")[0]
    .toLowerCase();
  if (!CAMPAIGN_HOSTS.includes(host)) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  if (pathname === LP_PATH) return NextResponse.next();

  // 307 (temporário): o navegador não grava o redirecionamento, dá pra mudar depois
  return NextResponse.redirect(`https://${host}${LP_PATH}${search}`, 307);
}

export const config = {
  // fora: arquivos do Next e qualquer arquivo com extensão (imagens, vídeos, fontes...)
  matcher: ["/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)"],
};
