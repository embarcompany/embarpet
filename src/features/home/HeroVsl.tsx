import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

type HeroVslCopy = {
  label: string;
  listen: string;
  soundCheck: string;
  play: string;
  pause: string;
};

/* VSL da hero (pedido do Igor, 14/12/2026): vídeo vertical numa moldura com cantos marcados.
   Começa com um trecho leve de 8 s, mudo e em loop; o vídeo inteiro (5,7 MB) só carrega no clique,
   volta ao início e toca com som. */
export function HeroVsl({ copy }: { copy: HeroVslCopy }) {
  const [full, setFull] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const fullRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!full || !fullRef.current) return;
    const video = fullRef.current;
    video.currentTime = 0;
    video.muted = false;
    void video.play().catch(() => setPaused(true));
  }, [full]);

  const toggle = () => {
    const video = fullRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <figure className="ep-hero-vsl" aria-label={copy.label}>
      <div className="ep-hero-vsl__frame">
        <i className="ep-hero-vsl__corner ep-hero-vsl__corner--tl" aria-hidden="true" />
        <i className="ep-hero-vsl__corner ep-hero-vsl__corner--tr" aria-hidden="true" />
        <i className="ep-hero-vsl__corner ep-hero-vsl__corner--bl" aria-hidden="true" />
        <i className="ep-hero-vsl__corner ep-hero-vsl__corner--br" aria-hidden="true" />
        <div className="ep-hero-vsl__screen">
          {full ? (
            <>
              <video
                ref={fullRef}
                src="/embarpet-hero-vsl-540.mp4"
                poster="/embarpet-hero-vsl-poster.jpg"
                playsInline
                preload="auto"
                aria-label={copy.label}
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                onEnded={() => setPaused(true)}
                onTimeUpdate={(event) => {
                  const video = event.currentTarget;
                  if (video.duration) setProgress(video.currentTime / video.duration);
                }}
                onClick={toggle}
              />
              <button type="button" className="ep-hero-vsl__toggle" aria-label={paused ? copy.play : copy.pause} onClick={toggle}>
                {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
              </button>
              <span className="ep-hero-vsl__progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></span>
            </>
          ) : (
            <>
              {reducedMotion ? (
                <img src="/embarpet-hero-vsl-poster.jpg" alt="" aria-hidden="true" fetchPriority="high" decoding="async" />
              ) : (
                <video src="/embarpet-hero-vsl-teaser.mp4" poster="/embarpet-hero-vsl-poster.jpg" muted autoPlay loop playsInline preload="auto" aria-hidden="true" />
              )}
              <button type="button" className="ep-hero-vsl__listen" onClick={() => setFull(true)}>
                <span>{copy.listen}</span>
                <VolumeX size={30} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
      <figcaption className="ep-hero-vsl__caption">
        <Volume2 size={15} aria-hidden="true" />
        {copy.soundCheck}
      </figcaption>
    </figure>
  );
}
