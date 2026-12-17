import { useEffect, useRef, useState } from "react";

/** Preferência do sistema por menos movimento: vídeo vira só o pôster, slider fica parado. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

export type StoryHeroMediaProps = {
  /** Vídeo de fundo (mudo, em loop). Sem vídeo, as imagens se revezam. */
  video?: { src: string; poster: string } | null;
  /** Fotos do slider; a primeira também é o pôster do vídeo. */
  images: string[];
  /** Enquadramento de cada foto (object-position), na mesma ordem de images. */
  positions?: Array<string | undefined>;
  /** Tempo de cada foto, em ms (padrão 5000). */
  interval?: number;
  onSlideChange?: (index: number) => void;
  /** false liga o som: o vídeo volta ao início e toca com áudio. */
  muted?: boolean;
  className?: string;
};

/** Fundo do topo das histórias: vídeo ou fotos em crossfade, com o degradê petróleo à esquerda para o texto branco.
    Fica absoluto e preenche o pai (que precisa de position:relative e overflow:hidden). */
export function StoryHeroMedia({ video, images, positions, interval = 5000, onSlideChange, muted = true, className }: StoryHeroMediaProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [slide, setSlide] = useState(0);
  const showVideo = Boolean(video) && !reducedMotion;
  const slides = images.slice(0, 5);
  const slidesKey = slides.join("|");

  // Vídeo só roda quando está na tela.
  useEffect(() => {
    const element = videoRef.current, root = rootRef.current;
    if (!showVideo || !element || !root) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) void element.play().catch(() => undefined); else element.pause(); }, { threshold: .15 });
    observer.observe(root);
    return () => observer.disconnect();
  }, [showVideo, video?.src]);

  // Ligar o som recomeça o vídeo.
  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    element.muted = muted;
    if (!muted) { element.currentTime = 0; void element.play().catch(() => undefined); }
  }, [muted]);

  // Sem vídeo: troca de foto a cada `interval` (parado com menos movimento).
  useEffect(() => {
    setSlide(0);
    if (video || reducedMotion || slides.length < 2) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), interval);
    return () => window.clearInterval(timer);
  }, [slidesKey, video, reducedMotion, interval, slides.length]);

  useEffect(() => { onSlideChange?.(slide); }, [slide, onSlideChange]);

  return <div ref={rootRef} className={`ep-hero-media${className ? ` ${className}` : ""}`} aria-hidden="true">
    {video ? (showVideo
      ? <video ref={videoRef} poster={slides[0] ?? video.poster} muted autoPlay loop playsInline preload="metadata"><source src={video.src} type="video/mp4" /></video>
      : <img src={slides[0] ?? video.poster} alt="" fetchPriority="high" />)
      : slides.map((src, index) => <img key={src} src={src} alt="" className={`ep-hero-media__slide${index === slide ? " is-active" : ""}`} fetchPriority={index === 0 ? "high" : undefined} loading={index === 0 ? "eager" : "lazy"} decoding="async" style={positions?.[index] ? { objectPosition: positions[index] } : undefined} />)}
    <span className="ep-hero-media__shade" />
  </div>;
}

export default StoryHeroMedia;
