import { useEffect, useRef } from "react";
import { CaseDragCards } from "./case-drag-cards";
import { partnerCases } from "../../features/home/partners";
import { embarkationGallerySrcs, homeContent, type EmbarkationGallerySrc } from "../../features/home/home-content";
import { contentLocale, useLocale } from "../../i18n/locale";

/* Seções da home que se repetem em outras páginas (pedido do Igor, 17/12/2026):
   a faixa de fotos de embarques e as histórias com cartões arrastáveis. Um componente só,
   para a home e a página Sobre ficarem sempre iguais. Estilos em home.css, carregado no site todo. */

// Apenas pets em deslocamento, embarque ou cabine entram na sequência editorial.
const embarkationGallery: readonly EmbarkationGallerySrc[] = embarkationGallerySrcs;

export function EmbarkationMarquee() {
  const { locale } = useLocale();
  const { marqueeLabel: label, galleryAlts: alts } = homeContent[contentLocale(locale)];
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Carrossel infinito nunca pausa (decisão do Igor, 11/12/2026): sem botão e sem parar no mouse.
  // A segunda trilha é a cópia técnica do loop. A sequência-base é longa o
  // bastante para que as fotos não se repitam visualmente durante a navegação.
  const rails = [0, 1];
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const rail = track?.querySelector<HTMLElement>(".ep-embarkation-marquee__rail");
    if (!viewport || !track || !rail) return;

    let frame = 0;
    let offset = 0;
    let lastFrame = performance.now();
    let railWidth = rail.getBoundingClientRect().width;
    let isVisible = true;
    let isDragging = false;
    let dragPointerId: number | null = null;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let velocity = 0;
    let resumeAt = 0;
    const speed = 46;
    // Arrastar continua funcionando; depois de soltar, a faixa volta a andar sozinha.
    const normalizeOffset = () => {
      if (railWidth <= 0) return;
      while (offset <= -railWidth) offset += railWidth;
      while (offset > 0) offset -= railWidth;
    };
    const render = (now: number) => {
      const elapsed = Math.min(now - lastFrame, 40);
      lastFrame = now;
      if (isVisible && !document.hidden && railWidth > 0 && !isDragging) {
        if (Math.abs(velocity) > .015) {
          offset += velocity * elapsed;
          velocity *= Math.pow(.9, elapsed / 16.67);
        } else if (now >= resumeAt) {
          velocity = 0;
          offset -= (elapsed / 1000) * speed;
        }
        normalizeOffset();
        track.style.transform = `translate3d(${offset}px,0,0)`;
      }
      frame = window.requestAnimationFrame(render);
    };
    const resizeObserver = new ResizeObserver(() => {
      railWidth = rail.getBoundingClientRect().width;
      if (railWidth > 0) offset = -(Math.abs(offset) % railWidth);
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      lastFrame = performance.now();
    }, { threshold: 0.01 });
    const resetFrameTime = () => { lastFrame = performance.now(); };
    const startDrag = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      isDragging = true;
      dragPointerId = event.pointerId;
      lastPointerX = event.clientX;
      lastPointerTime = performance.now();
      velocity = 0;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    };
    const moveDrag = (event: PointerEvent) => {
      if (!isDragging || dragPointerId !== event.pointerId) return;
      const now = performance.now();
      const delta = event.clientX - lastPointerX;
      const elapsed = Math.max(now - lastPointerTime, 1);
      offset += delta;
      normalizeOffset();
      velocity = delta / elapsed;
      lastPointerX = event.clientX;
      lastPointerTime = now;
      track.style.transform = `translate3d(${offset}px,0,0)`;
      event.preventDefault();
    };
    const endDrag = (event: PointerEvent) => {
      if (!isDragging || dragPointerId !== event.pointerId) return;
      isDragging = false;
      dragPointerId = null;
      resumeAt = performance.now() + 650;
      viewport.classList.remove("is-dragging");
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    };

    resizeObserver.observe(rail);
    intersectionObserver.observe(viewport);
    document.addEventListener("visibilitychange", resetFrameTime);
    viewport.addEventListener("pointerdown", startDrag);
    viewport.addEventListener("pointermove", moveDrag);
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    frame = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", resetFrameTime);
      viewport.removeEventListener("pointerdown", startDrag);
      viewport.removeEventListener("pointermove", moveDrag);
      viewport.removeEventListener("pointerup", endDrag);
      viewport.removeEventListener("pointercancel", endDrag);
    };
  }, []);

  return <section className="ep-embarkation-marquee" aria-label={label}><div className="ep-embarkation-marquee__viewport" ref={viewportRef}><div className="ep-embarkation-marquee__track" ref={trackRef}>{rails.map((rail) => <div className="ep-embarkation-marquee__rail" key={rail} aria-hidden={rail ? "true" : undefined}>{embarkationGallery.map((src) => <figure className="ep-embarkation-marquee__item" key={`${src}-${rail}`}><img src={src} alt={rail ? "" : alts[src]} loading="lazy" decoding="async" draggable="false" /></figure>)}</div>)}</div></div></section>;
}

export function HomeStoriesSection() {
  const { locale } = useLocale();
  const lang = contentLocale(locale);
  const cases = homeContent[lang].cases;
  return <section className="ep-home-cases" id="historias"><CaseDragCards cases={[
    { id:"leandro-hassum", title:"Leandro Hassum", subtitle:cases["leandro-hassum"].subtitle, instagramHandle:"@leandrohassum", instagramUrl:"https://www.instagram.com/leandrohassum/", imageSrc:"/case-leandro-hassum.webp", imageAlt:cases["leandro-hassum"].imageAlt },
    { id:"kiliquinha", title:"Kiliquinha", subtitle:cases["kiliquinha"].subtitle, instagramHandle:"@kiliquinha", instagramUrl:"https://www.instagram.com/kiliquinha/", imageSrc:"/embarpet-service-management.webp", videoSrc:"/case-kiliquinha-preview-5s.mp4", previewWebmSrc:"/case-kiliquinha-preview-5s.webm", fullVideoSrc:"/case-kiliquinha-540.mp4", imageAlt:cases["kiliquinha"].imageAlt },
    { id:"talles-magno", title:"Talles Magno", subtitle:cases["talles-magno"].subtitle, instagramHandle:"@talles_magno", instagramUrl:"https://www.instagram.com/talles_magno/", imageSrc:"/case-talles-magno.jpg", imageAlt:cases["talles-magno"].imageAlt },
    { id:"renato-paiva", title:"Renato Paiva", subtitle:cases["renato-paiva"].subtitle, instagramHandle:"@renatopaiva009", instagramUrl:"https://www.instagram.com/renatopaiva009/", imageSrc:"/case-renato-paiva.jpeg", imageAlt:cases["renato-paiva"].imageAlt },
    ...partnerCases(lang),
  ]} showProof={false} /></section>;
}
