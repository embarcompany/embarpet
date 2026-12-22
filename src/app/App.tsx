import { lazy, Suspense } from "react";
import { getDestinationLanding } from "../features/destinations/destination-content";
import { modalityContent, type ModalitySlug } from "../features/modalities/modality-content";

// Cada página vira um pedaço de código próprio: quem abre a home não baixa destinos, Sobre, PetLuxo…
// No prerender o servidor espera o pedaço carregar (prerender), então o HTML sai completo.
const EmbarpetHome = lazy(() => import("../features/home/HomePage"));
const AnalysisPage = lazy(() => import("../features/analysis/AnalysisPage"));
const ThankYouPage = lazy(() => import("../features/thank-you/ThankYouPage"));
const ButtonsPage = lazy(() => import("../features/buttons/ButtonsPage"));
const AboutPage = lazy(() => import("../features/about/AboutPage"));
const DestinationPage = lazy(() => import("../features/destinations/DestinationUnitedStatesPage").then((module) => ({ default: module.DestinationPage })));
const ModalityPage = lazy(() => import("../features/modalities/ModalityPage").then((module) => ({ default: module.ModalityPage })));
const PetLuxoPage = lazy(() => import("../features/pet-luxo/PetLuxoPage"));
const PrivacyPage = lazy(() => import("../features/privacy/PrivacyPage"));
const StoriesPage = lazy(() => import("../features/stories/StoriesPage"));
const StoryPage = lazy(() => import("../features/stories/StoryPage"));
const GenericDestinationPage = lazy(() => import("../features/destinations/GenericDestinationPage"));
const NotFoundPage = lazy(() => import("../features/not-found/NotFoundPage"));
import { getStory } from "../features/stories/stories-data";
import { getDestinationCountry } from "../data/destination-countries";
import { getLocaleFromPath, locales, LocaleProvider, type Locale } from "../i18n/locale";
import { WhatsAppFloat } from "../components/ui/whatsapp-float";
import { CookieConsentBanner } from "../components/ui/cookie-consent";

/** Application shell. Future routes should be composed here, never inside the design system. */
export function App({ initialLocale = "pt-BR", initialPath = "/", initialSearch = "" }: { initialLocale?: Locale; initialPath?: string; initialSearch?: string }) {
  const pathname = typeof window !== "undefined" ? window.location.pathname : initialPath;
  const search = typeof window !== "undefined" ? window.location.search : initialSearch;
  const locale = typeof window !== "undefined" ? getLocaleFromPath(pathname) : initialLocale;
  const localePrefix = locales.filter((item) => item !== "pt-BR").join("|");
  const route = pathname.replace(new RegExp(`^/(${localePrefix})(?=/|$)`), "").replace(/\/+$/, "") || "/";
  // Modo LP (header enxuto, sem saída, para tráfego pago) é decidido por query param, nunca por
  // path: um path próprio (`-lp`) cria uma URL indexável a mais e duplica conteúdo para o Google.
  const isLp = new URLSearchParams(search).get("lp") === "1";
  const destinationSlug = route.startsWith("/destinos/") ? route.slice("/destinos/".length).replace(/\/+$/, "") : null;
  const destination = destinationSlug ? getDestinationLanding(destinationSlug) : undefined;
  // País sem página própria abre a página de destino genérica (só em português).
  const genericCountry = destinationSlug && !destination && locale === "pt-BR" ? getDestinationCountry(destinationSlug) : undefined;
  const modalitySlug = (route.startsWith("/modalidades/") ? route.slice("/modalidades/".length).replace(/\/+$/, "") : null) as ModalitySlug | null;
  const modality = modalitySlug && modalityContent[modalitySlug] ? modalityContent[modalitySlug] : undefined;
  const storySlug = route.startsWith("/historias/") ? route.slice("/historias/".length) : null;
  const story = storySlug ? getStory(storySlug) : undefined;
  const page = destination ? <DestinationPage destination={destination} isLp={isLp} />
    : genericCountry ? <GenericDestinationPage country={genericCountry} isLp={isLp} />
    : route === "/destinos" && locale === "pt-BR" ? <GenericDestinationPage isLp={isLp} />
    : modality ? <ModalityPage modality={modality} isLp={isLp} />
    : story ? <StoryPage story={story} isLp={isLp} />
    : route === "/historias" ? <StoriesPage isLp={isLp} />
    : route === "/pet-luxo" ? <PetLuxoPage isLp={isLp} />
    : (route === "/sobre" || route === "/quem-somos") ? <AboutPage isLp={isLp} />
    : route === "/viajar" ? <AnalysisPage />
    : route === "/obrigado" ? <ThankYouPage />
    : route === "/privacidade" ? <PrivacyPage isLp={isLp} />
    : route === "/design-system/botoes" ? <ButtonsPage />
    : (route === "/" || route === "/analise") ? <EmbarpetHome isLp={isLp} />
    // Endereço que não existe (inclusive destino, modalidade ou história com nome errado): página 404.
    : <NotFoundPage isLp={isLp} />;
  return (
    <LocaleProvider locale={locale}>
      <Suspense fallback={null}>{page}</Suspense>
      {/* No obrigado o único próximo passo é o botão do WhatsApp da página; o flutuante competiria com ele. */}
      {route === "/obrigado" ? null : <WhatsAppFloat />}
      <CookieConsentBanner />
    </LocaleProvider>
  );
}

