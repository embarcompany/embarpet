"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { PublicLead } from "../../lead-contract";
import { trackConversionEvent } from "../../lib/analytics";
import { getDestinationCountry } from "../../data/destination-countries";
import { toCountry } from "../../features/destinations/generic-destination";
import { analysisSentRecently, hasMayaConversation, markMayaNudged, mayaNudgedToday } from "../../lib/maya-memory";
// O chat da Maya (fluxo, base de espécies, estilos) só é baixado quando alguém abre o chat.
const WhatsAppChatModal = lazy(() => import("./whatsapp-chat-modal").then((module) => ({ default: module.WhatsAppChatModal })));

export type LeadContext = Omit<PublicLead, "consent">;

const defaultLeadContext: LeadContext = {
  source: "whatsapp_float",
  page: "global",
  origin: "Brasil",
  destination: "Internacional",
  species: "dog",
  size: "medium",
};

/** Helper global para abrir o modal de WhatsApp de qualquer lugar do site */
export function openWhatsAppModal(route?: { origin?: string; destination?: string; period?: string }) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("embarp:open-whatsapp", { detail: route }));
  }
}

const BALLOON_TEXT_TAGS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "BUTTON", "A", "STRONG", "LI", "SPAN"]);

/** Evita que o balão cubra texto/CTAs reais da página: amostra alguns pontos da área onde ele apareceria. */
function regionHasForegroundContent(rect: { left: number; top: number; right: number; bottom: number }): boolean {
  if (typeof document === "undefined") return false;
  const points: Array<[number, number]> = [
    [rect.left + 10, rect.top + 10],
    [(rect.left + rect.right) / 2, (rect.top + rect.bottom) / 2],
    [rect.right - 10, rect.bottom - 10],
    [rect.left + 10, rect.bottom - 10],
  ];
  for (const [x, y] of points) {
    if (x < 0 || y < 0) continue;
    const stack = document.elementsFromPoint(x, y);
    for (const el of stack) {
      if (el.closest(".ep-whatsapp-float")) continue;
      if (BALLOON_TEXT_TAGS.has(el.tagName) && (el.textContent || "").trim().length > 0) return true;
    }
  }
  return false;
}

// Formulários e planejadores da página (ex.: planejador do hero dos destinos). No celular o balão
// ocupa quase a largura da tela, então não aparece enquanto qualquer um deles estiver visível.
const PLANNER_SELECTOR = 'form, fieldset, input:not([type="hidden"]), select, textarea, [class*="__planner"], .ep-hero-route-starter';

function plannerInView(): boolean {
  if (typeof document === "undefined") return false;
  const viewportHeight = window.innerHeight;
  for (const el of document.querySelectorAll(PLANNER_SELECTOR)) {
    if (el.closest(".ep-whatsapp-float, .ep-cookie-consent, [role='dialog']")) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.bottom > 0 && rect.top < viewportHeight) return true;
  }
  return false;
}

function getRouteFromLocation(): { origin?: string; destination?: string; period?: string } {
  if (typeof window === "undefined") return {};
  const query = new URLSearchParams(window.location.search);
  const origin = query.get("origin") || undefined;
  const destination = query.get("destination") || undefined;
  const period = query.get("period") || undefined;

  const pathname = window.location.pathname;
  if (pathname.startsWith("/destinos/")) {
    const slug = pathname.replace("/destinos/", "").replace(/\/+$/, "");
    const slugMap: Record<string, string> = {
      "estados-unidos": "Estados Unidos",
      "portugal": "Portugal",
      "espanha": "Espanha",
      "italia": "Itália",
      "franca": "França",
      "alemanha": "Alemanha",
      "reino-unido": "Reino Unido",
      "canada": "Canadá",
      "uruguai": "Uruguai",
      "paraguai": "Paraguai",
      "argentina": "Argentina",
      "chile": "Chile",
      "japao": "Japão",
      "australia": "Austrália",
    };
    return {
      origin: origin || "Brasil",
      destination: destination || slugMap[slug] || slug.replace(/-/g, " "),
      period,
    };
  }

  return { origin, destination, period };
}

const DEFAULT_NUDGE = "Vamos começar a analisar a sua viagem e a do seu pet?";

/** Texto da chamada conforme a página (Igor, 22/12/2026). Só nas páginas em português. */
function nudgeTextForPage(destination?: string): string {
  if (typeof window === "undefined") return DEFAULT_NUDGE;
  if (hasMayaConversation()) return "Quer continuar de onde parou?";
  const path = window.location.pathname.replace(/\/+$/, "");
  if (/^\/(en|es|ja)(\/|$)/.test(path)) return DEFAULT_NUDGE;
  // Página de destino genérica: o país vem da lista, com o artigo certo ("para a França").
  const generic = path.startsWith("/destinos/") ? getDestinationCountry(path.slice("/destinos/".length)) : undefined;
  if (generic) return `Vai levar seu pet ${toCountry(generic)}?`;
  if (path.startsWith("/destinos/") && destination) {
    const withArticle: Record<string, string> = { "Estados Unidos": "os Estados Unidos", "Itália": "a Itália", "Espanha": "a Espanha", "Argentina": "a Argentina", "Uruguai": "o Uruguai", "Paraguai": "o Paraguai" };
    return `Vai levar seu pet para ${withArticle[destination] ?? destination}?`;
  }
  if (path === "/pet-luxo") return "Quer que um consultor acompanhe a viagem do seu pet?";
  if (path === "/modalidades/viagem-na-cabine") return "Quer saber se o seu pet pode viajar na cabine?";
  if (path === "/modalidades/bagagem-acompanhada") return "Quer saber se o seu pet pode ir no seu voo?";
  if (path === "/modalidades/compartimento-de-cargas") return "Vamos ver como fica a viagem do seu pet no avião?";
  if (path === "/modalidades/suporte-emocional") return "Quer entender como fica a viagem com suporte emocional?";
  if (path.startsWith("/historias")) return "Vamos planejar a próxima história, a do seu pet?";
  return DEFAULT_NUDGE;
}

export function WhatsAppFloat({
  context = defaultLeadContext,
  onStart,
}: {
  context?: LeadContext;
  onStart?: (context: LeadContext) => void;
}) {
  const [nudgePhase, setNudgePhase] = useState<"hidden" | "typing" | "message">("hidden");
  const [personaRevealed, setPersonaRevealed] = useState(false);
  const [chatModalOpen, setChatModalOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const triggerWrapRef = useRef<HTMLSpanElement>(null);
  const [nudgeText, setNudgeText] = useState(DEFAULT_NUDGE);
  const [activeRoute, setActiveRoute] = useState<{ origin?: string; destination?: string; period?: string }>({
    origin: context.origin,
    destination: context.destination,
    period: context.period,
  });

  useEffect(() => {
    // 1. Contexto inteligente a partir da URL se não estiver explícito
    const routeFromUrl = getRouteFromLocation();
    if (routeFromUrl.origin || routeFromUrl.destination || routeFromUrl.period) {
      setActiveRoute((prev) => ({
        origin: prev.origin || routeFromUrl.origin,
        // "Internacional" é só o texto padrão: o país da página vale mais.
        destination: context !== defaultLeadContext && prev.destination ? prev.destination : routeFromUrl.destination || prev.destination,
        period: prev.period || routeFromUrl.period,
      }));
    }

    setNudgeText(nudgeTextForPage(routeFromUrl.destination));
    // A chamada aparece no máximo uma vez por dia; quem já enviou a análise não é chamado de novo
    // (Igor, 22/12/2026). Sem chamada, a foto da Maya já aparece no botão.
    const quietToday = mayaNudgedToday() || analysisSentRecently();
    if (quietToday) setPersonaRevealed(true);

    // 2. Efeito de balão digitando, disparado só ao passar a primeira dobra (nunca por timer).
    let messageTimer: ReturnType<typeof setTimeout> | undefined;
    let autoDismissTimer: ReturnType<typeof setTimeout> | undefined;
    let hasTriggered = false;
    // No celular o balão ocupa boa parte da tela: some mais cedo e ao rolar.
    const isPhone = window.matchMedia("(max-width: 620px)").matches;
    let shownAtY: number | null = null;
    // Some de vez: cancela também o timer do "digitando", senão a mensagem voltaria depois de escondida.
    const dismissNudge = () => {
      if (messageTimer) clearTimeout(messageTimer);
      if (autoDismissTimer) clearTimeout(autoDismissTimer);
      setNudgePhase("hidden");
      window.removeEventListener("scroll", hideOnScroll);
    };
    let hideCheckFrame = 0;
    const hideOnScroll = () => {
      if (hideCheckFrame) return;
      hideCheckFrame = window.requestAnimationFrame(() => {
        hideCheckFrame = 0;
        const scrolledAway = shownAtY !== null && Math.abs(window.scrollY - shownAtY) > 160;
        if (scrolledAway || plannerInView()) dismissNudge();
      });
    };

    const startTypingSequence = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      markMayaNudged();
      setPersonaRevealed(true);
      setNudgePhase("typing");
      if (isPhone) {
        shownAtY = window.scrollY;
        window.addEventListener("scroll", hideOnScroll, { passive: true });
      }
      messageTimer = setTimeout(() => {
        // Se um formulário entrou na tela durante o "digitando", o balão some em vez de cobrir os campos.
        if (isPhone && plannerInView()) {
          dismissNudge();
          return;
        }
        setNudgePhase("message");
        autoDismissTimer = setTimeout(dismissNudge, isPhone ? 6000 : 11000);
      }, 1400);
    };

    // Na home o balão espera o Método (#como-funciona) chegar ao meio da tela, para não disputar
    // a primeira dobra com o botão de análise. Nas outras páginas vale a dobra: uma tela rolada.
    // Com o diagnóstico aberto, nunca aparece.
    let firstEligibleY: number | null = null;
    let lastCheckAt = 0;
    const revealOnScroll = () => {
      if (document.querySelector(".ep-analysis-modal")) return;
      const method = document.getElementById("como-funciona");
      if (method ? method.getBoundingClientRect().top > window.innerHeight * 0.5 : window.scrollY <= window.innerHeight) return;
      const now = Date.now();
      if (now - lastCheckAt < 150) return;
      lastCheckAt = now;
      // No celular, nunca aparece com um formulário ou planejador visível (nem quando forçado).
      if (isPhone && plannerInView()) return;
      if (firstEligibleY === null) firstEligibleY = window.scrollY;
      // Depois de rolar 2 telas sem achar um ponto livre, mostra mesmo assim (nunca fica em silêncio pra sempre).
      const forceShow = window.scrollY - firstEligibleY > window.innerHeight * 2;
      if (!forceShow) {
        const anchor = triggerWrapRef.current?.getBoundingClientRect();
        if (anchor) {
          const balloonRect = { left: Math.max(4, anchor.left - 292), top: anchor.top - 12, right: anchor.left - 12, bottom: anchor.bottom + 12 };
          if (regionHasForegroundContent(balloonRect)) return;
        }
      }
      startTypingSequence();
      window.removeEventListener("scroll", revealOnScroll);
    };
    if (!quietToday) window.addEventListener("scroll", revealOnScroll, { passive: true });

    // 3. Ouvir eventos globais de abertura do WhatsApp
    const handleGlobalOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ origin?: string; destination?: string; period?: string }>;
      const detail = customEvent.detail || {};
      setActiveRoute((prev) => ({
        origin: detail.origin || prev.origin,
        destination: detail.destination || prev.destination,
        period: detail.period || prev.period,
      }));
      setNudgePhase("hidden");
      setChatModalOpen(true);
    };

    const handleAnalysisOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ origin?: string; destination?: string; period?: string; mode?: string }>;
      if (customEvent.detail?.mode === "whatsapp") {
        handleGlobalOpen(event);
      }
    };

    const handlePopState = () => {
      const isWhatsapp =
        window.location.pathname.endsWith("/whatsapp") ||
        (window.location.search.includes("mode=whatsapp"));
      if (isWhatsapp) {
        const route = getRouteFromLocation();
        setActiveRoute(route);
        setChatModalOpen(true);
      }
    };

    handlePopState();
    window.addEventListener("embarp:open-whatsapp", handleGlobalOpen);
    window.addEventListener("embarp:open-analysis", handleAnalysisOpen);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("scroll", revealOnScroll);
      window.removeEventListener("scroll", hideOnScroll);
      window.removeEventListener("embarp:open-whatsapp", handleGlobalOpen);
      window.removeEventListener("embarp:open-analysis", handleAnalysisOpen);
      window.removeEventListener("popstate", handlePopState);
      if (messageTimer) clearTimeout(messageTimer);
      if (autoDismissTimer) clearTimeout(autoDismissTimer);
      if (hideCheckFrame) window.cancelAnimationFrame(hideCheckFrame);
    };
  }, []);

  // Maya sempre visível no celular (Igor, 16/12/2026). Só some enquanto um botão
  // "Quero minha análise grátis" passa por baixo do canto de baixo à direita, onde ela fica.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const float = document.querySelector<HTMLElement>(".ep-whatsapp-float");
    if (!float) return;
    let observer: IntersectionObserver | null = null;
    let rescanFrame = 0;
    const overlapping = new Set<Element>();
    const isOwnButton = (el: Element) => float.contains(el);

    const build = () => {
      observer?.disconnect();
      overlapping.clear();
      setTucked(false);
      const style = window.getComputedStyle(float);
      const right = parseFloat(style.right) || 16;
      const bottom = parseFloat(style.bottom) || 16;
      // Área do botão (54 px) mais uma folga de 12 px em volta: cerca de 78 x 78 px.
      const zone = 54 + 24;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const top = Math.max(0, vh - bottom - zone + 12);
      const left = Math.max(0, vw - right - zone + 12);
      const marginBottom = Math.max(0, bottom - 12);
      const marginRight = Math.max(0, right - 12);
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) overlapping.add(entry.target);
            else overlapping.delete(entry.target);
          }
          setTucked(overlapping.size > 0);
        },
        { rootMargin: `-${top}px -${marginRight}px -${marginBottom}px -${left}px` }
      );
      document.querySelectorAll(".ep-ds-button--analysis").forEach((el) => {
        if (isOwnButton(el)) return;
        observer?.observe(el);
      });
    };

    build();
    // Botões que entram depois (menu, seções carregadas sob demanda) também contam;
    // observar de novo um botão já observado não faz nada.
    const mutations = new MutationObserver(() => {
      if (rescanFrame) return;
      rescanFrame = window.requestAnimationFrame(() => {
        rescanFrame = 0;
        document.querySelectorAll(".ep-ds-button--analysis").forEach((el) => {
          if (!isOwnButton(el)) observer?.observe(el);
        });
        overlapping.forEach((el) => {
          if (!el.isConnected) overlapping.delete(el);
        });
        setTucked(overlapping.size > 0);
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", onResize);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (rescanFrame) window.cancelAnimationFrame(rescanFrame);
    };
  }, []);

  const handleStart = () => {
    trackConversionEvent("whatsapp_clicked", {
      source: "floating_balloon",
      has_route: Boolean(activeRoute.origin && activeRoute.destination),
    });
    setNudgePhase("hidden");
    if (onStart) {
      onStart({
        ...context,
        origin: activeRoute.origin || context.origin,
        destination: activeRoute.destination || context.destination,
        period: activeRoute.period || context.period,
      });
    } else {
      setChatModalOpen(true);
    }
  };

  const handleDirectTrigger = () => {
    trackConversionEvent("whatsapp_clicked", {
      source: "floating_trigger_direct",
      has_route: Boolean(activeRoute.origin && activeRoute.destination),
    });
    setNudgePhase("hidden");
    if (onStart) {
      onStart({
        ...context,
        origin: activeRoute.origin || context.origin,
        destination: activeRoute.destination || context.destination,
        period: activeRoute.period || context.period,
      });
    } else {
      setChatModalOpen((prev) => !prev);
    }
  };

  return (
    <>
      <aside className={`ep-whatsapp-float${tucked && nudgePhase === "hidden" ? " is-tucked" : ""}`} aria-label="Conversa com a Maya aqui no site">
        {nudgePhase !== "hidden" && !chatModalOpen ? (
          <div
            className={`ep-whatsapp-balloon ${nudgePhase === "typing" ? "ep-whatsapp-balloon--typing" : "ep-whatsapp-balloon--message"}`}
            onClick={handleStart}
            role="button"
            tabIndex={0}
            aria-label="Conversar com a Maya aqui no site"
          >
            {nudgePhase === "typing" ? (
              <div className="ep-whatsapp-balloon__typing">
                <span className="ep-whatsapp-balloon__dots" aria-label="Digitando">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            ) : (
              <p className="ep-whatsapp-balloon__text">
                {nudgeText}
              </p>
            )}
            <span className="ep-whatsapp-balloon__tail" aria-hidden="true" />
          </div>
        ) : null}

        <span className="ep-whatsapp-trigger-wrap" ref={triggerWrapRef}>
          <button
            className={`ep-whatsapp-trigger ${personaRevealed ? "ep-whatsapp-trigger--persona" : ""}`}
            type="button"
            aria-label="Conversar com a Maya aqui no site"
            aria-expanded={chatModalOpen}
            onClick={handleDirectTrigger}
          >
            <span className="ep-whatsapp-trigger__flip">
              <span className="ep-whatsapp-trigger__face ep-whatsapp-trigger__face--front">
                <img src="/icons/social/whatsapp-white.svg" alt="" width="26" height="26" />
              </span>
              <span className="ep-whatsapp-trigger__face ep-whatsapp-trigger__face--back">
                <img className="ep-whatsapp-trigger__avatar" src="/embarpet-maya.webp" alt="" />
              </span>
            </span>
          </button>
          {personaRevealed ? <span className="ep-whatsapp-trigger__online-dot" aria-label="Online" /> : null}
        </span>
      </aside>

      {chatModalOpen ? <Suspense fallback={null}><WhatsAppChatModal
        open={chatModalOpen}
        onClose={() => setChatModalOpen(false)}
        initialRoute={{
          origin: activeRoute.origin,
          destination: activeRoute.destination,
          period: activeRoute.period,
        }}
        analyticsSource="whatsapp_floating_widget"
      /></Suspense> : null}
    </>
  );
}
