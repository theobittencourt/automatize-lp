"use client";

import { useEffect } from "react";

// Conta da Automatize na ConverteAI (vem no código de incorporação de cada vídeo).
const CONVERTEAI_ACCOUNT = "e51c523b-0c57-48af-b4d9-af5dfdcb4a8e";

// Player da VSL (vturb / ConverteAI). Recebe só o id do vídeo, ex.:
// "6b1aba75cf342520c2fd4612" (sem o prefixo "vid-"). `vertical` para vídeo 9:16
// (o espaço reservado até o player carregar fica com a altura certa).
//
// O <vturb-smartplayer> vai por innerHTML de propósito: o script da ConverteAI
// reescreve o conteúdo do elemento, e se o React for dono dele a hidratação
// quebra (ids do resto da página saem diferentes do servidor).
export function VturbPlayer({ videoId, vertical = false }: { videoId: string; vertical?: boolean }) {
  const src = `https://scripts.converteai.net/${CONVERTEAI_ACCOUNT}/players/${videoId}/v4/player.js`;

  useEffect(() => {
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    document.head.appendChild(script);
  }, [src]);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: `<vturb-smartplayer id="vid-${videoId}" style="display:block;margin:0 auto;width:100%"><div class="vturb-player-placeholder" style="position:relative;width:100%;padding:${vertical ? "177.7778%" : "56.25%"} 0 0;z-index:0;background-color:black"></div></vturb-smartplayer>`,
      }}
    />
  );
}
