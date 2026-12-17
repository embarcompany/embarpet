"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Star, Volume2, VolumeX } from "../../design-system/embarpet-icons";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { InternalLink } from "./buttons";
import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";
import "./case-cards.css";

const casesCopy: Record<ContentLocale, { region: string; canvas: string; trips: string; rating: string; titleA: string; titleB: string; lead: string; drag: string; more: string; mute: string; unmute: string; goTo: string; to: string; prev: string; next: string; of: string; nav: string }> = {
  "pt-BR": { region: "Histórias de famílias atendidas pela Embarpet", canvas: "Histórias de famílias atendidas. Arraste os cartões para explorar", trips: "embarques realizados", rating: "4,9 estrelas no Google", titleA: "Histórias de quem", titleB: "confiou na jornada", lead: "Jornadas acompanhadas pela Embarpet", drag: "Arraste os cartões para explorar", more: "Ver todas as histórias", mute: "Silenciar", unmute: "Ativar som", to: "para", goTo: "Ir para", prev: "História anterior", next: "Próxima história", of: "de", nav: "Navegar pelas histórias" },
  en: { region: "Stories from families Embarpet has helped", canvas: "Stories from families we have helped. Drag the cards to explore.", trips: "pets flown", rating: "4.9 stars on Google", titleA: "Stories from families", titleB: "who trusted the journey", lead: "Real journeys accompanied by Embarpet", drag: "Drag the cards to explore their stories", more: "See more on Instagram", mute: "Mute", unmute: "Turn on sound", to: "to", goTo: "Go to", prev: "Previous story", next: "Next story", of: "of", nav: "Browse the stories" },
  es: { region: "Historias de familias atendidas por Embarpet", canvas: "Historias de familias atendidas. Arrastra las tarjetas para explorar.", trips: "viajes realizados", rating: "4,9 estrellas en Google", titleA: "Historias de quienes", titleB: "confiaron en el viaje", lead: "Viajes acompañados por Embarpet", drag: "Arrastra las tarjetas para explorar los relatos", more: "Ver más en Instagram", mute: "Silenciar", unmute: "Activar sonido", to: "a", goTo: "Ir a", prev: "Historia anterior", next: "Siguiente historia", of: "de", nav: "Navegar por las historias" },
  ja: { region: "Embarpetがサポートしたご家族のストーリー", canvas: "ご家族の声。カードをドラッグしてご覧ください。", trips: "件の渡航実績", rating: "Googleで4.9つ星", titleA: "旅を任せてくださった", titleB: "ご家族のストーリー", lead: "Embarpetが付き添った実際の旅の記録です", drag: "カードをドラッグしてストーリーをご覧ください", more: "Instagramでもっと見る", mute: "ミュート", unmute: "音声をオン", to: "から", goTo: "移動:", prev: "前のストーリー", next: "次のストーリー", of: "/", nav: "ストーリーを切り替える" },
};
const INSTAGRAM = "https://www.instagram.com/embar.pet/";

// Rotas chegam como "Origem → Destino"; a seta vira ícone (o BUTTONS.md proíbe "→" em texto).
// O leitor de tela ouve a palavra do idioma ("para"), não o nome do símbolo.
const routeLabel = (text: string, toWord: string) => {
  const [from, to] = text.split(" → ");
  return to ? <>{from} <ArrowRight className="ep-inline-arrow" size={12} aria-hidden="true" /><span className="sr-only">{toWord}</span> {to}</> : text;
};

export type CaseCard = { id: string; title: string; subtitle: string; imageSrc: string; imageAlt: string; videoSrc?: string; previewWebmSrc?: string; fullVideoSrc?: string; instagramHandle?: string; instagramUrl?: string };
type Position = { x: number; y: number };
// Margem inicial considera a rotação dos cartões; eles já nascem inteiros dentro do canvas.
const positions: Position[] = [{ x: 7, y: 9 }, { x: 9, y: 48 }, { x: 74, y: 9 }, { x: 71, y: 48 }, { x: 17, y: 60 }];
const rotations = [-7, 5, 7, -5, 3];
// Com mais de 5 cartões (home com as parcerias, 11/12/2026): três faixas de cada lado do texto central,
// alternando esquerda e direita. Os primeiros da lista ficam por cima da pilha.
// Respiro em volta do texto (pedido do Igor, 17/12/2026): os cartões do meio abrem para os lados
// e as faixas de cima e de baixo se afastam do título, deixando cerca de 56px livres no computador.
const manyPositions: Position[] = [
  { x: 4, y: 6 }, { x: 77, y: 6 }, { x: 5, y: 61 }, { x: 76, y: 61 }, { x: 10, y: 34 }, { x: 73, y: 34 },
  { x: 29, y: 1 }, { x: 53, y: 1 }, { x: 29, y: 65 }, { x: 53, y: 65 }, { x: 17, y: 1 }, { x: 65, y: 1 },
  { x: 17, y: 65 }, { x: 65, y: 65 }, { x: 3, y: 34 }, { x: 77, y: 34 },
];
const manyRotations = [-6, 5, 4, -5, 3, -3, 6, -4, -5, 4, 5, -6, -3, 3, -4, 5];

function CaseVideo({ item, unmuted, loop = false }: { item: CaseCard; unmuted: boolean; loop?: boolean }) {
  const useFullVideo = unmuted && Boolean(item.fullVideoSrc);
  const mp4Src = useFullVideo ? item.fullVideoSrc : item.videoSrc;
  return <video className="ep-case-card__image" poster={item.imageSrc} aria-label={item.imageAlt} autoPlay loop={loop} muted={!unmuted} playsInline preload="metadata" onTimeUpdate={(event) => { if (!useFullVideo && event.currentTarget.currentTime >= 5) event.currentTarget.currentTime = 0; }}>
    {!useFullVideo && item.previewWebmSrc ? <source src={item.previewWebmSrc} type="video/webm" /> : null}
    {mp4Src ? <source src={mp4Src} type="video/mp4" /> : null}
  </video>;
}

export function CaseDragCards({ cases, showProof = true }: { cases: CaseCard[]; showProof?: boolean }) {
  const { locale, path } = useLocale();
  const c = casesCopy[contentLocale(locale)];
  /* A página de Histórias só existe em português; nas outras línguas o link segue para o Instagram. */
  const moreLink = locale === "pt-BR" ? { href: path("/historias") } : { href: INSTAGRAM, external: true };
  const many = cases.length > positions.length;
  const layout = many ? manyPositions : positions;
  const tilts = many ? manyRotations : rotations;
  // Começa igual no servidor e no cliente; o media query só atualiza após hidratar.
  const [isMobile, setIsMobile] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const areaRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [currentPositions, setCurrentPositions] = useState<Record<string, Position>>({});
  const [topCard, setTopCard] = useState<string | null>(null);
  const [loadedVideos, setLoadedVideos] = useState<Record<string, boolean>>({});
  const [unmutedVideos, setUnmutedVideos] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  // Navegação sem arraste (botões e setas do teclado): o cartão atual sobe para a frente e ganha destaque.
  const [currentIndex, setCurrentIndex] = useState(0);
  const [keyboardNav, setKeyboardNav] = useState(false);
  const mobileCases = useMemo(() => {
    const kiliquinha = cases.find((item) => item.id === "kiliquinha");
    return kiliquinha ? [kiliquinha, ...cases.filter((item) => item.id !== "kiliquinha")] : cases;
  }, [cases]);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");
    const update = () => setIsMobile(media.matches);
    update(); media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!isMobile || mobileCases.length < 2) return;
    const interval = window.setInterval(() => setMobileIndex((current) => (current + 1) % mobileCases.length), 5200);
    return () => window.clearInterval(interval);
  }, [isMobile, mobileCases.length]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("data-case-id");
      if (id) setLoadedVideos((current) => current[id] ? current : { ...current, [id]: true });
      observer.unobserve(entry.target);
    }), { rootMargin: "180px" });
    cases.filter((item) => item.videoSrc).forEach((item) => { const card = cardRefs.current[item.id]; if (card) observer.observe(card); });
    return () => observer.disconnect();
  }, [cases]);
  const moveCard = (event: PointerEvent<HTMLElement>, item: CaseCard) => {
    const area = areaRef.current;
    if (!area) return;
    const bounds = area.getBoundingClientRect();
    const card = event.currentTarget.getBoundingClientRect();
    const inset = 22;
    let xPixels = Math.max(inset, Math.min(bounds.width - card.width - inset, event.clientX - bounds.left - card.width / 2));
    let yPixels = Math.max(inset, Math.min(bounds.height - card.height - inset, event.clientY - bounds.top - card.height / 2));
    const caseIndex = cases.findIndex((caseItem) => caseItem.id === item.id);
    const startsOnLeft = (layout[caseIndex]?.x ?? 50) < 50;
    const centerGap = 30;
    if (startsOnLeft) xPixels = Math.min(xPixels, Math.max(inset, bounds.width / 2 - centerGap - card.width));
    else xPixels = Math.max(xPixels, Math.min(bounds.width - card.width - inset, bounds.width / 2 + centerGap));
    const protectedCopy = area.querySelector<HTMLElement>(".ep-case-canvas__center")?.getBoundingClientRect();
    if (protectedCopy) {
      // Mesmo respiro da posição inicial: arrastado, o cartão também não encosta no texto.
      const gap = 48;
      const safe = { left: protectedCopy.left - bounds.left - gap, right: protectedCopy.right - bounds.left + gap, top: protectedCopy.top - bounds.top - gap, bottom: protectedCopy.bottom - bounds.top + gap };
      const overlapsCopy = xPixels < safe.right && xPixels + card.width > safe.left && yPixels < safe.bottom && yPixels + card.height > safe.top;
      if (overlapsCopy) {
        const cardCenterX = xPixels + card.width / 2;
        const cardCenterY = yPixels + card.height / 2;
        const copyCenterX = (safe.left + safe.right) / 2;
        const copyCenterY = (safe.top + safe.bottom) / 2;
        const horizontal = Math.abs(cardCenterX - copyCenterX) / Math.max(1, safe.right - safe.left) > Math.abs(cardCenterY - copyCenterY) / Math.max(1, safe.bottom - safe.top);
        if (horizontal) xPixels = cardCenterX < copyCenterX ? Math.max(inset, safe.left - card.width) : Math.min(bounds.width - card.width - inset, safe.right);
        else yPixels = cardCenterY < copyCenterY ? Math.max(inset, safe.top - card.height) : Math.min(bounds.height - card.height - inset, safe.bottom);
      }
    }
    if (startsOnLeft) xPixels = Math.min(xPixels, Math.max(inset, bounds.width / 2 - centerGap - card.width));
    else xPixels = Math.max(xPixels, Math.min(bounds.width - card.width - inset, bounds.width / 2 + centerGap));
    const x = (xPixels / bounds.width) * 100;
    const y = (yPixels / bounds.height) * 100;
    setCurrentPositions((current) => ({ ...current, [item.id]: { x, y } }));
  };
  const startDrag = (event: PointerEvent<HTMLElement>, item: CaseCard) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setActive(item.id); setTopCard(item.id);
    moveCard(event, item);
  };
  const toggleVideoSound = (item: CaseCard) => {
    if (!loadedVideos[item.id]) setLoadedVideos((current) => ({ ...current, [item.id]: true }));
    setUnmutedVideos((current) => ({ ...current, [item.id]: !current[item.id] }));
  };
  const showCard = (index: number, focus = false) => {
    const total = cases.length;
    if (!total) return;
    const nextIndex = (index + total) % total;
    const item = cases[nextIndex];
    setCurrentIndex(nextIndex); setTopCard(item.id); setKeyboardNav(true);
    if (!loadedVideos[item.id] && item.videoSrc) setLoadedVideos((current) => ({ ...current, [item.id]: true }));
    if (focus) cardRefs.current[item.id]?.focus();
  };
  const onCardKeyDown = (event: KeyboardEvent<HTMLElement>, index: number) => {
    if (event.target !== event.currentTarget) return;
    const keys: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: cases.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    showCard(keys[event.key], true);
  };
  const onMobileKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (mobileCases.length < 2 || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    event.preventDefault();
    setMobileIndex((current) => (event.key === "ArrowRight" ? (current + 1) % mobileCases.length : (current - 1 + mobileCases.length) % mobileCases.length));
  };
  const swipeStartRef = useRef(0);
  const swipeDeltaRef = useRef(0);
  const startSwipe = (event: PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = event.clientX;
    swipeDeltaRef.current = 0;
  };
  const moveSwipe = (event: PointerEvent<HTMLDivElement>) => {
    swipeDeltaRef.current = event.clientX - swipeStartRef.current;
  };
  const endSwipe = () => {
    const delta = swipeDeltaRef.current;
    swipeDeltaRef.current = 0;
    if (Math.abs(delta) < 40 || mobileCases.length < 2) return;
    setMobileIndex((current) => (delta < 0 ? (current + 1) % mobileCases.length : (current - 1 + mobileCases.length) % mobileCases.length));
  };
  return <>
    <div className="ep-case-carousel" aria-label={c.region}>
      <div className="ep-case-carousel__heading">{showProof ? <div className="ep-case-canvas__proof"><p className="ep-eyebrow"><strong>+2.000</strong> {c.trips}</p><span className="ep-case-google"><img loading="lazy" decoding="async" src="/logo-google.svg" alt="Google" /><b>4,9</b><span aria-label={c.rating}><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /></span></span></div> : null}<h2>{c.titleA}<br />{c.titleB}</h2><p>{c.lead}</p></div>
      <div className="ep-case-carousel__viewport" tabIndex={0} role="group" aria-label={c.nav} onKeyDown={onMobileKeyDown} onPointerDown={startSwipe} onPointerMove={moveSwipe} onPointerUp={endSwipe} onPointerCancel={endSwipe}><div className="ep-case-carousel__track" style={{ transform:`translateX(-${mobileIndex * 100}%)` }}>{mobileCases.map((item, index) => <article className={mobileIndex === index ? "ep-case-carousel__card is-active" : "ep-case-carousel__card"} key={item.id}>{item.videoSrc && mobileIndex === index ? <CaseVideo item={item} unmuted={Boolean(unmutedVideos[item.id])} loop /> : <img className="ep-case-card__image" src={item.imageSrc} alt={item.imageAlt} loading="lazy" decoding="async" draggable={false} />}<div className="ep-case-carousel__story-progress" aria-hidden="true">{mobileCases.map((story, storyIndex) => <i className={storyIndex < mobileIndex ? "is-complete" : storyIndex === mobileIndex ? "is-current" : ""} key={story.id} />)}</div>{item.videoSrc ? <button type="button" className="ep-case-card__sound" onPointerDown={(event) => event.stopPropagation()} onClick={() => toggleVideoSound(item)}>{unmutedVideos[item.id] ? <VolumeX size={12} /> : <Volume2 size={12} />}{unmutedVideos[item.id] ? c.mute : c.unmute}</button> : null}<span><b>{item.title}</b><small>{routeLabel(item.subtitle, c.to)}</small>{item.instagramHandle && item.instagramUrl ? <a className="ep-case-card__instagram" href={item.instagramUrl} target="_blank" rel="noreferrer" onPointerDown={(event) => event.stopPropagation()}><span className="ep-case-card__instagram-icon" aria-hidden="true" />{item.instagramHandle}</a> : null}</span></article>)}</div></div>
      <div className="ep-case-carousel__pagination">{mobileCases.map((item, index) => <button key={item.id} type="button" className={mobileIndex === index ? "is-active" : ""} onClick={() => setMobileIndex(index)} aria-label={`${c.goTo} ${item.title}`} aria-current={mobileIndex === index ? "true" : undefined} />)}</div>
      <InternalLink {...moreLink}>{c.more}</InternalLink>
    </div>
    <div className="ep-case-canvas" ref={areaRef} aria-label={c.canvas}>
      <div className="ep-case-canvas__center">{showProof ? <div className="ep-case-canvas__proof"><p className="ep-eyebrow"><strong>+2.000</strong> {c.trips}</p><span className="ep-case-google"><img loading="lazy" decoding="async" src="/logo-google.svg" alt="Google" /><b>4,9</b><span aria-label={c.rating}><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /><Star size={9} fill="currentColor" /></span></span></div> : null}<h2>{c.titleA}<br />{c.titleB}</h2><p>{c.drag}</p><InternalLink {...moreLink}>{c.more}</InternalLink></div>
      {cases.map((item, index) => { const position = currentPositions[item.id] ?? layout[index]; return <article ref={(node) => { cardRefs.current[item.id] = node; }} data-case-id={item.id} className={`ep-case-card${active === item.id ? " is-active" : ""}${topCard === item.id ? " is-top" : ""}${keyboardNav && currentIndex === index ? " is-current" : ""}`} data-depth={many ? (index < 4 ? 0 : index < 9 ? 1 : 2) : undefined} key={item.id} tabIndex={0} aria-label={`${item.title}, ${item.subtitle.replace(" → ", ` ${c.to} `)}, ${index + 1} ${c.of} ${cases.length}`} onKeyDown={(event) => onCardKeyDown(event, index)} onFocus={(event) => { if (event.target === event.currentTarget) { setCurrentIndex(index); setTopCard(item.id); } }} style={{ left: `${position.x}%`, top: `${position.y}%`, "--ep-case-rotation": `${tilts[index]}deg`, zIndex: topCard === item.id ? 20 : many ? cases.length - index : index + 1 } as CSSProperties} onPointerDown={(event) => { setKeyboardNav(false); setCurrentIndex(index); startDrag(event, item); }} onPointerMove={(event) => active === item.id && moveCard(event, item)} onPointerUp={() => setActive(null)} onPointerCancel={() => setActive(null)}>
        {item.videoSrc && loadedVideos[item.id] ? <CaseVideo item={item} unmuted={Boolean(unmutedVideos[item.id])} loop /> : <img className="ep-case-card__image" src={item.imageSrc} alt={item.imageAlt} draggable={false} loading="lazy" decoding="async" />}{item.videoSrc ? <button type="button" className="ep-case-card__sound" onPointerDown={(event) => event.stopPropagation()} onClick={() => toggleVideoSound(item)}>{unmutedVideos[item.id] ? <VolumeX size={12} /> : <Volume2 size={12} />}{unmutedVideos[item.id] ? c.mute : c.unmute}</button> : null}<span><b>{item.title}</b><small>{routeLabel(item.subtitle, c.to)}</small>{item.instagramHandle && item.instagramUrl ? <a className="ep-case-card__instagram" href={item.instagramUrl} target="_blank" rel="noreferrer" onPointerDown={(event) => event.stopPropagation()}><span className="ep-case-card__instagram-icon" aria-hidden="true" />{item.instagramHandle}</a> : null}</span>
      </article>; })}
    </div>
  </>;
}
