"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Trava de VSL: o conteúdo embrulhado em <VslGate> só aparece quando o vídeo
// chega em `delaySeconds`. Quem já liberou uma vez vê a página inteira direto.
//
// Como funciona: o player da ConverteAI (v4) tem o displayHiddenElements, que
// mostra elementos escondidos num tempo do vídeo. Em vez de deixar o player
// mexer no layout das seções, ele mostra só um marcador invisível; quando o
// marcador aparece, liberamos o conteúdo pelo React.
//
// Pra ver a página liberada sem assistir (testes, aprovação): ?vsl=liberada

type Player = HTMLElement & {
  displayHiddenElements?: (seconds: number, selectors: string[], options?: { persist?: boolean }) => void;
};

const VslGateContext = createContext(false);

export function useVslRevealed() {
  return useContext(VslGateContext);
}

export function VslGateProvider({
  videoId,
  delaySeconds,
  children,
}: {
  videoId: string;
  delaySeconds: number;
  children: React.ReactNode;
}) {
  const [revealed, setRevealed] = useState(false);
  const markerId = `vsl-marker-${videoId}`;
  const storageKey = `vsl-liberada-${videoId}`;

  useEffect(() => {
    const reveal = () => {
      setRevealed(true);
      try {
        localStorage.setItem(storageKey, "1");
      } catch {
        // navegação anônima sem storage: só não lembra na próxima visita
      }
    };

    const params = new URLSearchParams(window.location.search);
    let stored = false;
    try {
      stored = localStorage.getItem(storageKey) === "1";
    } catch {}
    if (params.get("vsl") === "liberada" || stored) {
      reveal();
      return;
    }

    const marker = document.getElementById(markerId);
    const player = document.getElementById(`vid-${videoId}`) as Player | null;
    if (!marker || !player) return;

    // o player troca o display do marcador quando chega no tempo
    const observer = new MutationObserver(() => {
      if (getComputedStyle(marker).display !== "none") reveal();
    });
    observer.observe(marker, { attributes: true, attributeFilter: ["style", "class"] });

    let armed = false;
    const arm = () => {
      if (armed || typeof player.displayHiddenElements !== "function") return;
      armed = true;
      player.displayHiddenElements(delaySeconds, [`#${markerId}`], { persist: true });
    };
    player.addEventListener("player:ready", arm);
    arm(); // se o player já estava pronto antes deste efeito

    return () => {
      observer.disconnect();
      player.removeEventListener("player:ready", arm);
    };
  }, [videoId, delaySeconds, markerId, storageKey]);

  return (
    <VslGateContext.Provider value={revealed}>
      <div id={markerId} aria-hidden style={{ display: "none" }} />
      {children}
    </VslGateContext.Provider>
  );
}

// Esconde o conteúdo até a VSL liberar. Fica no HTML (bom pra SEO), só oculto.
export function VslGate({ children }: { children: React.ReactNode }) {
  const revealed = useVslRevealed();
  return <div hidden={!revealed}>{children}</div>;
}

// O contrário do VslGate: só aparece enquanto a página está travada
// (ex.: o aviso "página completa liberada aos 5:30").
export function VslLockedOnly({ children }: { children: React.ReactNode }) {
  const revealed = useVslRevealed();
  return <div hidden={revealed}>{children}</div>;
}
