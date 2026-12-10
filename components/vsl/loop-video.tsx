"use client";

import { useEffect, useRef } from "react";

// Vídeo curto em loop, sem som, que só baixa e toca quando aparece na tela
// (o conteúdo atrás da trava da VSL fica oculto e não gasta banda à toa).
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // o React não põe o atributo "muted" no HTML do servidor; sem ele o
    // navegador bloqueia o autoplay
    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      loop
      muted
      playsInline
      preload="none"
      className={className}
    />
  );
}
