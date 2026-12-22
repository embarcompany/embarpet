import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { AnalysisButton } from "../../components/ui/buttons";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { ChevronDown, ChevronLeft, Plane, Star } from "../../design-system/embarpet-icons";
import { CountryFlag } from "../../components/ui/country-flag";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import { stories } from "./stories-data";
import { StoryFolderCard } from "./StoryCard";
import { StoryHeroMedia, useReducedMotion } from "./StoryHeroMedia";
import type { Story } from "./stories-types";

/** País com artigo, para a pergunta do cartão final ("para o Japão", "para Portugal"). */
const countryWithArticle: Record<string, string> = { "Japão": "o Japão", "Estados Unidos": "os Estados Unidos", "Irlanda": "a Irlanda", "Eslovênia": "a Eslovênia", "México": "o México", "Bélgica": "a Bélgica", "Brasil": "o Brasil", "Portugal": "Portugal", "Canadá": "o Canadá", "Peru": "o Peru" };

function Stars({ rating = 5 }: { rating?: number }) {
  return <span className="ep-story-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill={index < Math.round(rating) ? "currentColor" : "none"} />)}</span>;
}

/** Tachinha do mural: cabeça redonda brilhante em turquesa (degradê radial, reflexo branco, borda mais escura),
    agulha de metal entrando na foto e sombra curta na foto. Desenho próprio, sem emoji. */
const pinTilts = [-12, 8, -5, 14];
function Pin({ tilt = 0 }: { tilt?: number }) {
  const id = useId().replace(/:/g, "");
  return <svg className="ep-cp-print__pin" viewBox="0 0 40 42" fill="none" aria-hidden="true" style={{ "--pin-rot": `${tilt}deg` } as CSSProperties}>
    <defs>
      <radialGradient id={`${id}-head`} cx="36%" cy="30%" r="72%">
        <stop offset="0" stopColor="#c9fbfd" />
        <stop offset=".22" stopColor="#5fe0e8" />
        <stop offset=".62" stopColor="#14b3c0" />
        <stop offset="1" stopColor="#0a6f78" />
      </radialGradient>
      <linearGradient id={`${id}-collar`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#0a8f99" />
        <stop offset=".45" stopColor="#5fe0e8" />
        <stop offset="1" stopColor="#065a62" />
      </linearGradient>
      <linearGradient id={`${id}-needle`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8a959a" />
        <stop offset=".45" stopColor="#f1f4f5" />
        <stop offset="1" stopColor="#6b767b" />
      </linearGradient>
      <radialGradient id={`${id}-shadow`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#05262a" stopOpacity=".62" />
        <stop offset="1" stopColor="#05262a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="26.5" cy="36.8" rx="9" ry="3.6" fill={`url(#${id}-shadow)`} />
    <path d="M20.4 28 L22.9 37.2 L21.9 37.5 L19.2 28.3 Z" fill={`url(#${id}-needle)`} />
    <path d="M12.6 23.6c0 2.3 3.3 4.1 7.4 4.1s7.4-1.8 7.4-4.1l-1 3c-.6 1.7-3.2 2.9-6.4 2.9s-5.8-1.2-6.4-2.9Z" fill={`url(#${id}-collar)`} />
    <ellipse cx="20" cy="23.6" rx="7.4" ry="2.5" fill="#0a8f99" />
    <circle cx="20" cy="13.5" r="12.5" fill={`url(#${id}-head)`} stroke="#06535a" strokeOpacity=".55" strokeWidth="1" />
    <ellipse cx="15.2" cy="8.2" rx="4.8" ry="2.8" transform="rotate(-32 15.2 8.2)" fill="#fff" fillOpacity=".88" />
    <circle cx="26" cy="18.6" r="1.4" fill="#fff" fillOpacity=".35" />
  </svg>;
}

/** Posição de cada bolinha de foto em volta do texto final (computador). No celular, 3 em cima e 3 embaixo. */
const orbitSpots: Array<{ top: string; left: string; size: number; delay: number }> = [
  { top: "6%", left: "6%", size: 112, delay: 0 },
  { top: "40%", left: "2%", size: 72, delay: 1.2 },
  { top: "72%", left: "9%", size: 96, delay: 2.4 },
  { top: "4%", left: "22%", size: 60, delay: 3.1 },
  { top: "82%", left: "26%", size: 64, delay: .6 },
  { top: "8%", left: "82%", size: 104, delay: 1.8 },
  { top: "44%", left: "89%", size: 68, delay: 2.9 },
  { top: "74%", left: "80%", size: 120, delay: .9 },
  { top: "3%", left: "70%", size: 58, delay: 3.6 },
  { top: "84%", left: "66%", size: 66, delay: 1.5 },
];

const modalityLabel: Record<string, string> = { cabine: "Na cabine", carga: "Como carga", bagagem: "Bagagem acompanhada", "suporte-emocional": "Suporte emocional", petluxo: "PetLuxo, com a equipe Embarpet", porão: "No porão", despachado: "Despachado" };

/** Página de uma história: topo com vídeo ou fotos e o cartão de embarque, mural dos momentos, depoimento, chamada final e outras histórias. */
export function StoryPage({ story, isLp = false }: { story: Story; isLp?: boolean }) {
  const { path } = useLocale();
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const slides = Array.from(new Set([story.cover, ...story.moments.map((moment) => moment.image)])).slice(0, 5);

  useEffect(() => setPageMetadata({ title: `${story.pets}: ${story.origin} para ${story.destinationCity} | Histórias Embarpet`, description: story.summary, canonicalPath: path(`/historias/${story.slug}`) }), [story, path]);

  const route: AnalysisRouteContext = story.direction === "vindo"
    ? { origin: story.destinationCountry === "Brasil" ? undefined : story.destinationCountry, destination: "Brasil", destinationCode: "BR" }
    : story.originCode && story.originCode !== "BR"
      // Rota fora do Brasil (ex.: Lima para Toronto): origem é o país entre parênteses, ou a própria origem.
      ? { origin: story.origin.match(/\(([^)]+)\)/)?.[1] ?? story.origin, originCode: story.originCode, destination: story.destinationCountry, destinationCode: story.countryCode }
      : { origin: "Brasil", originCode: "BR", destination: story.destinationCountry, destinationCode: story.countryCode };
  const others = stories.filter((item) => item.slug !== story.slug).sort((a, b) => Number(b.destinationCountry === story.destinationCountry) - Number(a.destinationCountry === story.destinationCountry)).slice(0, 3);

  const orbitPhotos = Array.from(new Set([story, ...stories.filter((item) => item.slug !== story.slug)].flatMap((item) => [item.card?.image ?? item.cover]))).slice(0, orbitSpots.length);

  // Avaliação de teste nunca vai para o site publicado: em produção ela some e fica a nota geral do Google.
  // O selo visível "TEXTO DE TESTE" foi tirado a pedido do Igor (16/12/2026) para ele julgar o layout;
  // o que segura os textos de teste fora do site no ar é esta checagem de import.meta.env.DEV (falsa no build de produção).
  const review = story.review && (!story.review.placeholder || import.meta.env.DEV) ? story.review : undefined;
  const photo = story.card?.image ?? story.cover;
  const photoPosition = story.card?.position ? { objectPosition: story.card.position } : undefined;

  const facts: Array<[string, string]> = [
    ["Quem viajou", story.pets],
    ...(story.modality ? [["Como viajou", modalityLabel[story.modality] ?? story.modality] as [string, string]] : []),
  ];

  const coming = story.direction === "vindo";
  const passOriginCode = story.originCode ?? (coming ? story.countryCode : "BR");
  const passDestinationCode = coming ? "BR" : story.countryCode;
  /* Mural: cada foto entra quando chega na tela (pedido do Igor, 16/12). Sem animação para quem pede movimento reduzido. */
  const boardRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = boardRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".ep-cp-print"));
    if (reducedMotion || typeof IntersectionObserver === "undefined") { items.forEach((item) => item.classList.add("is-in")); return; }
    list.classList.add("is-animated");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); observer.unobserve(entry.target); }
    }), { threshold: 0.25, rootMargin: "0px 0px -8% 0px" });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [story.slug, reducedMotion]);
  const scrollToJourney = () => document.getElementById("story-journey")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={[]} ctaLabel="Quero minha análise grátis" onCtaClick={() => setAnalysisOpen(true)} />
    <main className="ep-stories-page ep-story">
      {/* Topo: vídeo da viagem (mudo, em loop) ou fotos que se revezam, com o título à esquerda e o cartão de embarque à direita. */}
      <section className="ep-cp-hero"><div className="ep-cp-hero__frame">
        <StoryHeroMedia key={story.slug} video={story.video} images={slides} />
        <div className="ep-cp-hero__grid">
          <div className="ep-cp-hero__content">
            <a className="ep-cp-hero__back ep-ds-link ep-ds-link--on-dark" href={path("/historias")}><ChevronLeft size={16} aria-hidden="true" />Ver todas as histórias</a>
            <h1>{story.title}</h1>
            <p className="ep-cp-hero__route">{story.origin}<Plane size={16} aria-hidden="true" />{story.destinationCity === story.destinationCountry ? story.destinationCity : `${story.destinationCity}, ${story.destinationCountry}`}</p>
            <div className="ep-cp-hero__actions ep-on-dark">
              <AnalysisButton size="lg" onClick={() => setAnalysisOpen(true)}>Quero minha análise grátis</AnalysisButton>
              <button type="button" className="ep-cp-hero__more ep-ds-button ep-ds-button--internal ep-ds-button--on-dark ep-ds-button--lg" onClick={scrollToJourney}><span>Ver história</span><i className="ep-ds-button__arrow" aria-hidden="true"><ChevronDown /></i></button>
            </div>
            {/* Sem botão de som: o vídeo do topo roda sempre mudo (regra do Igor, 16/12). */}
          </div>
          {/* Ficha como cartão de embarque: cidades grandes com o avião no meio, dados embaixo do picote. */}
          <div className="ep-story-pass" aria-label="Ficha da viagem">
            <div className="ep-story-pass__route">
              <div><span>Saída</span><strong><CountryFlag code={passOriginCode} className="ep-story-flag" />{story.origin}</strong></div>
              <span className="ep-story-pass__plane" aria-hidden="true"><Plane size={18} /></span>
              <div><span>Chegada</span><strong><CountryFlag code={passDestinationCode} className="ep-story-flag" />{story.destinationCity}</strong>{story.destinationCity === story.destinationCountry ? null : <small>{story.destinationCountry}</small>}</div>
            </div>
            <dl className="ep-story-pass__facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </div>
      </div></section>

      {/* A viagem como mural: cada momento é uma foto impressa presa com tachinha, em zigue-zague. */}
      <section className="ep-cp-board" id="story-journey" aria-labelledby="story-journey-title"><div className="ep-container">
        <div className="ep-cp-board__intro">
          <h2 id="story-journey-title" className="ep-cp-board__title">A viagem, momento a momento</h2>
          <p className="ep-cp-board__lead">{story.summary}</p>
        </div>
        <ol className="ep-cp-board__list" ref={boardRef}>{story.moments.map((moment, index) => <li key={moment.key} className="ep-cp-print">
          <Pin tilt={pinTilts[index % pinTilts.length]} />
          <figure>
            <span className="ep-cp-print__photo"><img src={moment.image} alt={moment.alt} loading="lazy" decoding="async" /></span>
            <figcaption><h3>{moment.title}</h3><p>{moment.text}</p></figcaption>
          </figure>
        </li>)}</ol>
      </div></section>

      {/* Um momento só de depoimento: cartão com a foto à esquerda e a citação à direita.
          Avaliação marcada como teste (placeholder) só aparece no ambiente local; no site publicado cai para a frase da família e a nota geral do Google. */}
      <section className="ep-story-review" aria-label="Avaliação"><div className="ep-container">
        {review ? <figure className="ep-story-testimonial">
          <img className="ep-story-testimonial__photo" src={photo} alt="" loading="lazy" decoding="async" style={photoPosition} />
          <div className="ep-story-testimonial__body">
            <Stars rating={review.rating} /><span className="sr-only">Nota {review.rating} de 5</span>
            <blockquote><p>{review.text}</p></blockquote>
            <figcaption>
              <strong>{review.author}</strong>
              <span className="ep-story-testimonial__source"><img src="/logo-google.svg" alt="" width={18} height={18} />Avaliação no Google</span>
            </figcaption>
          </div>
        </figure> : <>
          {story.quote ? <figure className="ep-story-testimonial">
            <img className="ep-story-testimonial__photo" src={photo} alt="" loading="lazy" decoding="async" style={photoPosition} />
            <div className="ep-story-testimonial__body">
              <blockquote><p>{story.quote}</p></blockquote>
              <figcaption><strong>{story.quoteBy === "tutor" ? `Família de ${story.pets}, no vídeo da viagem` : `${story.pets}, contando a viagem`}</strong></figcaption>
            </div>
          </figure> : null}
          <div className="ep-story-review__card ep-story-review__card--aggregate">
            <img src="/logo-google.svg" alt="Google" width={28} height={28} />
            <strong>4,9</strong>
            <span className="ep-story-review__meta"><Stars /><span>Avaliação no Google das famílias que viajaram com a Embarpet</span></span>
            <span className="sr-only">Nota 4,9 de 5 no Google</span>
          </div>
        </>}
      </div></section>

      {/* Final: texto no centro, fotos redondas dos pets de todas as histórias flutuando em volta. */}
      <section className="ep-cp-cta">
        <div className="ep-cp-cta__orbit ep-cp-cta__orbit--top" aria-hidden="true">{orbitPhotos.slice(0, 5).map((src, index) => { const spot = orbitSpots[index]; return <img key={src} src={src} alt="" loading="lazy" decoding="async" style={{ top: spot.top, left: spot.left, width: spot.size, height: spot.size, animationDelay: `${spot.delay}s` }} />; })}</div>
        <div className="ep-cp-cta__text">
          <h2>Quer {story.direction === "vindo" ? "trazer" : "levar"} o seu pet para <em>{countryWithArticle[story.direction === "vindo" ? "Brasil" : story.destinationCountry] ?? story.destinationCountry} também?</em></h2>
          <p>Conte a rota, o prazo e o perfil do seu pet e a equipe da Embarpet monta o plano completo da sua viagem</p>
          <AnalysisButton size="lg" onClick={() => setAnalysisOpen(true)}>Quero minha análise grátis</AnalysisButton>
          <p className="ep-cp-cta__proof"><span><b>+2.000</b> embarques realizados</span><span className="ep-cp-cta__divider" aria-hidden="true" /><span className="ep-cp-cta__seals"><img src="/logo-ipata.png" alt="IPATA" /><img src="/logo-iata.png" alt="IATA" /><small>Credenciados</small></span></p>
        </div>
        <div className="ep-cp-cta__orbit ep-cp-cta__orbit--bottom" aria-hidden="true">{orbitPhotos.slice(5).map((src, index) => { const spot = orbitSpots[index + 5]; return <img key={src} src={src} alt="" loading="lazy" decoding="async" style={{ top: spot.top, left: spot.left, width: spot.size, height: spot.size, animationDelay: `${spot.delay}s` }} />; })}</div>
      </section>

      {others.length ? <section className="ep-story-more"><div className="ep-container">
        <h2 className="ep-title-lg">Outras histórias</h2>
        <ul className="ep-stories-grid ep-stories-grid--three ep-cp-more">{others.map((item) => <li key={item.slug}><StoryFolderCard story={item} /></li>)}</ul>
      </div></section> : null}
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={route} analyticsSource={`historia_${story.slug}`} />
    <SiteFooter onAnalysisClick={() => setAnalysisOpen(true)} />
  </>;
}

export default StoryPage;
