"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { isScrollLockActive, lockScroll } from "../../lib/scroll-lock";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Crown,
  Globe2,
  HeartHandshake,
  HelpCircle,
  Menu,
  Package,
  Plane,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
  type EpIcon,
} from "../../design-system/embarpet-icons";
import { OPEN_ANALYSIS_EVENT } from "../../lib/lp-mode";
import { cn } from "../../lib/utils";
import { AnalysisButton } from "./buttons";
import { contentLocale, languageOptions, localizePath, publishedLocales, useLocale, type ContentLocale } from "../../i18n/locale";

const navCopy: Record<ContentLocale, { searchLanguage: string; noLanguage: string; openMenu: string; mainNav: string; breadcrumb: string; logoTitle: string }> = {
  "pt-BR": { searchLanguage: "Buscar idioma", noLanguage: "Nenhum idioma encontrado.", openMenu: "Abrir menu", mainNav: "Navegação principal", breadcrumb: "Você está em", logoTitle: "Embarpet — Transporte Aéreo Internacional de Pets" },
  en: { searchLanguage: "Search language", noLanguage: "No language found.", openMenu: "Open menu", mainNav: "Main navigation", breadcrumb: "Breadcrumb", logoTitle: "Embarpet — International Pet Air Transport" },
  es: { searchLanguage: "Buscar idioma", noLanguage: "No se encontró ningún idioma.", openMenu: "Abrir menú", mainNav: "Navegación principal", breadcrumb: "Estás en", logoTitle: "Embarpet — Transporte aéreo internacional de mascotas" },
  ja: { searchLanguage: "言語を検索", noLanguage: "該当する言語がありません。", openMenu: "メニューを開く", mainNav: "メインナビゲーション", breadcrumb: "現在の位置", logoTitle: "Embarpet — ペットの国際航空輸送" },
};
import { countryFlagSvg } from "../../lib/country-flag";

export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
  icon?: EpIcon;
  flagSrc?: string;
  badge?: string;
  badges?: string[];
  highlight?: boolean;
  colSpan?: number;
  /** "analysis": em vez de navegar, abre a análise (ex.: "Outros destinos", rota fora da lista). */
  action?: "analysis";
};

export type NavigationItem = NavigationLink & {
  children?: NavigationLink[];
  featuredChildren?: NavigationLink[];
  promoAction?: {
    badge?: string;
    badges?: string[];
    icon?: EpIcon;
    title: string;
    description: string;
    buttonLabel: string;
    imageSrc?: string;
    href?: string;
  };
};

export function extractBadges(item?: { badge?: string; badges?: string[] } | null): string[] {
  if (!item) return [];
  if (item.badges && item.badges.length > 0) return item.badges;
  if (!item.badge) return [];
  if (item.badge.includes("·")) {
    return item.badge.split("·").map((s) => s.trim()).filter(Boolean);
  }
  return [item.badge];
}

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { locale, text } = useLocale();
  const nav = navCopy[contentLocale(locale)];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = languageOptions.find((option) => option.code === locale) ?? languageOptions[0];
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const filteredOptions = languageOptions.filter((option) => publishedLocales.includes(option.code)).filter((option) =>
    normalize(`${option.label} ${option.shortLabel} ${option.code}`).includes(normalize(query.trim()))
  );
  const cancelScheduledClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const close = () => {
    cancelScheduledClose();
    setOpen(false);
    setQuery("");
  };
  useEffect(() => () => cancelScheduledClose(), []);
  return (
    <div
      className={cn("ep-language-selector", compact && "ep-language-selector--compact")}
      // Abre só com clique (pedido do Igor, 14/12/2026): passar o mouse não abre mais.
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          close();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        type="button"
        aria-label={text.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span>
          <img src={current.flagSrc} alt="" aria-hidden="true" />
          {current.shortLabel}
        </span>
      </button>
      {open ? (
        <div className="ep-language-selector__menu">
          <label className="ep-language-selector__search">
            <Search size={15} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={nav.searchLanguage}
              aria-label={nav.searchLanguage}
            />
          </label>
          <div className="ep-language-selector__list" role="listbox" aria-label={text.language}>
            {filteredOptions.map((option) => (
              <a
                key={option.code}
                href={localizePath(option.code, window.location.pathname + window.location.search)}
                role="option"
                aria-selected={locale === option.code}
                onClick={close}
              >
                <span>
                  <img loading="lazy" decoding="async" src={option.flagSrc} alt="" aria-hidden="true" />
                </span>
                <b>{option.label}</b>
                {locale === option.code ? <Check size={14} aria-hidden="true" /> : null}
              </a>
            ))}
            {filteredOptions.length === 0 ? <p>{nav.noLanguage}</p> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader({
  logoSrc,
  items,
  cta,
  utilityItems = [],
  activeLabel,
  overlay = false,
  showLanguage = true,
  showMobileJourney = true,
  mobileCtaLabel,
  onCtaClick,
}: {
  logoSrc: string;
  items?: NavigationItem[];
  cta?: NavigationLink;
  utilityItems?: NavigationLink[];
  activeLabel?: string;
  overlay?: boolean;
  showLanguage?: boolean;
  showMobileJourney?: boolean;
  mobileCtaLabel?: string;
  onCtaClick?: () => void;
}) {
  const { locale, text, path } = useLocale();
  const nav = navCopy[contentLocale(locale)];
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  // Dois headers: no topo, transparente sobre o degradê; depois de rolar, cápsula flutuante.
  // Liga em 120px e só desliga abaixo de 40px, para não piscar perto do limite.
  const [scrolled, setScrolled] = useState(false);
  // A cápsula só aparece quando a pessoa rola para cima e já passou da primeira dobra
  // (pedido do Igor, 11/12/2026). Rolando para baixo, ou ainda na primeira tela, ela some.
  const [revealed, setRevealed] = useState(false);
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      // Página presa por um modal ou pelo menu: a rolagem não é da pessoa, o topo fica como está.
      if (isScrollLockActive()) { lastY = window.scrollY; return; }
      const y = window.scrollY;
      setScrolled((was) => (was ? y > 40 : y > 120));
      setAtTop(y <= 40);
      const delta = y - lastY;
      if (y <= window.innerHeight) setRevealed(false);
      else if (delta < -4) setRevealed(true);
      else if (delta > 4) setRevealed(false);
      // Rolando para baixo, um botão do topo que ficou selecionado (ex.: depois de fechar a análise)
      // segurava o topo na tela junto com a Maya. Solta a seleção para ele sumir (Igor, 17/12/2026).
      if (delta > 4 && y > 40) {
        const focused = document.activeElement;
        if (focused instanceof HTMLElement && focused.closest(".ep-site-header")) focused.blur();
      }
      if (Math.abs(delta) > 4) lastY = y;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchFocusRef = useRef(false);

  // Menu do celular aberto: a página de trás não rola. Fecha sozinho ao voltar no navegador,
  // ao trocar de âncora ou se a tela crescer até o menu do computador.
  useEffect(() => {
    if (!mobileOpen) return;
    const unlockScroll = lockScroll();
    const close = () => setMobileOpen(false);
    const desktop = window.matchMedia("(min-width:1181px)");
    const onDesktop = (event: MediaQueryListEvent) => { if (event.matches) close(); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("popstate", close);
    window.addEventListener("hashchange", close);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      unlockScroll();
      window.removeEventListener("popstate", close);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen]);

  const handleMenuEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpen(label);
  };

  const handleMenuLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(null);
    }, 220);
  };

  const closeMenuImmediately = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpen(null);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const standardItems = useMemo<NavigationItem[]>(
    () => [
      {
        label: text.navDestinations,
        href: path("/destinos/estados-unidos"),
        children: [
          { label: text.destUsaLabel, href: path("/destinos/estados-unidos"), description: text.destUsaDesc, flagSrc: countryFlagSvg("US") },
          { label: text.destPortugalLabel, href: path("/destinos/portugal"), description: text.destPortugalDesc, flagSrc: countryFlagSvg("PT") },
          { label: text.destSpainLabel, href: path("/destinos/espanha"), description: text.destSpainDesc, flagSrc: countryFlagSvg("ES") },
          { label: text.destItalyLabel, href: path("/destinos/italia"), description: text.destItalyDesc, flagSrc: countryFlagSvg("IT") },
          { label: text.destArgentinaLabel, href: path("/destinos/argentina"), description: text.destArgentinaDesc, flagSrc: countryFlagSvg("AR") },
          { label: text.destUruguayLabel, href: path("/destinos/uruguai"), description: text.destUruguayDesc, flagSrc: countryFlagSvg("UY") },
          { label: text.destParaguayLabel, href: path("/destinos/paraguai"), description: text.destParaguayDesc, flagSrc: countryFlagSvg("PY") },
          {
            label: text.destOtherLabel,
            href: "#planejar",
            action: "analysis",
            description: text.destOtherDesc,
            badge: text.destOtherBadge,
            icon: Globe2,
            colSpan: 2,
          },
        ],
        promoAction: {
          badge: text.destPromoBadge,
          icon: Compass,
          title: text.destPromoTitle,
          description: text.destPromoDesc,
          buttonLabel: text.destPromoButton,
          imageSrc: "/embarpet-megamenu-destinos.webp",
        },
      },
      {
        label: text.navModalities,
        href: path("/#modalidades"),
        children: [
          {
            label: text.modCabinLabel,
            href: path("/modalidades/viagem-na-cabine"),
            badge: text.modCabinBadge,
            description: text.modCabinDesc,
            icon: Plane,
          },
          {
            label: text.modLuggageLabel,
            href: path("/modalidades/bagagem-acompanhada"),
            badge: text.modLuggageBadge,
            description: text.modLuggageDesc,
            icon: Package,
          },
          {
            label: text.modCargoLabel,
            href: path("/modalidades/compartimento-de-cargas"),
            badge: text.modCargoBadge,
            description: text.modCargoDesc,
            icon: Route,
          },
          {
            label: text.modEmotionalLabel,
            href: path("/modalidades/suporte-emocional"),
            badge: text.modEmotionalBadge,
            description: text.modEmotionalDesc,
            icon: HeartHandshake,
          },
          {
            label: text.modPetluxoLabel,
            href: path("/pet-luxo"),
            badges: [...text.modPetluxoBadges],
            description: text.modPetluxoDesc,
            icon: Crown,
          },
        ],
        promoAction: {
          badge: text.modPromoBadge,
          icon: Stethoscope,
          title: text.modPromoTitle,
          description: text.modPromoDesc,
          buttonLabel: text.modPromoButton,
          imageSrc: "/embarpet-megamenu-modalidades.webp",
        },
      },
      {
        label: text.navAboutLabel,
        href: path("/sobre"),
        badges: [...text.navAboutBadges],
      },
      // Histórias reais: piloto só em português por enquanto.
      ...(locale === "pt-BR" ? [{ label: "Histórias", href: path("/historias") }] : []),
    ],
    [locale, path, text]
  );

  const navigationItems = items ?? standardItems;
  // Item da página atual em cápsula (pedido do Igor, 14/12/2026): sem activeLabel, descobre pelo endereço.
  const [pathActiveLabel, setPathActiveLabel] = useState<string | undefined>(undefined);
  useEffect(() => {
    const current = window.location.pathname.replace(/\/$/, "");
    const matches = (href: string) => {
      const target = href.split(/[?#]/)[0]!.replace(/\/$/, "");
      return Boolean(target) && target !== path("/").replace(/\/$/, "") && current === target;
    };
    const found = navigationItems.find((item) => matches(item.href) || [...(item.children ?? []), ...(item.featuredChildren ?? [])].some((child) => matches(child.href)));
    setPathActiveLabel(found?.label);
  }, [navigationItems, path]);
  const currentActiveLabel = activeLabel ?? pathActiveLabel;
  const resolvedCta = cta ?? { label: text.analyze, href: path("/analise") };
  const isHome = typeof window !== "undefined" && window.location.pathname === path("/");
  // Topo do celular (opção B, Igor 16/12/2026): abaixo de ~480 px o botão de análise vira
  // "Análise grátis". O botão do menu aberto e os da página continuam com o texto completo.
  const mobileCtaFull = mobileCtaLabel ?? resolvedCta.label;
  const mobileCtaShort: string | undefined = mobileCtaFull === text.analyze ? text.analyzeShort : undefined;

  const openMobilePlanner = (route: unknown = {}) => {
    const detail = route && typeof route === "object" && ("origin" in route || "destination" in route) ? route : {};
    setMobileOpen(false);
    if (!isHome) {
      window.location.assign(path("/analise"));
      return;
    }
    window.dispatchEvent(new CustomEvent("embarp:open-analysis", { detail }));
  };

  const skipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const main = document.querySelector("main");
    if (!main) return;
    event.preventDefault();
    if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
    main.focus();
  };

  const openPrimaryCta = () => {
    if (onCtaClick) {
      setMobileOpen(false);
      onCtaClick();
      return;
    }
    if (resolvedCta.href.startsWith("#")) {
      setMobileOpen(false);
      document.getElementById(resolvedCta.href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    openMobilePlanner();
  };

  return (
    <>
      <a className="ep-skip-link" href="#conteudo" onClick={skipToContent}>{text.skipToContent}</a>
      <header className={cn("ep-site-header", overlay && "ep-site-header--overlay", !showMobileJourney && "ep-site-header--compact-mobile", scrolled && !mobileOpen && "is-scrolled", mobileOpen && "is-menu-open", !atTop && !revealed && !mobileOpen && !open && "is-hidden")}>
        <nav className="ep-site-nav ep-container" aria-label={nav.mainNav}>
          {/* Left: Logo + Desktop Menu */}
          <div className="ep-site-nav__left">
            <a className="ep-site-logo" href={path("/")} title={nav.logoTitle}>
              <img className="ep-site-logo__light" src={logoSrc} alt="Embarpet" />
              <img className="ep-site-logo__dark" src="/brand/embarpet-logo-horizontal.svg" alt="" aria-hidden="true" />
              <img className="ep-site-logo__symbol" src="/brand/embarpet-simbolo.svg" alt="" aria-hidden="true" />
            </a>

            <div className="ep-site-nav__desktop">
              {navigationItems.map((item) => {
                const hasSubmenu = Boolean(item.children?.length || item.featuredChildren?.length);

                if (!hasSubmenu) {
                  return (
                    <a
                      key={item.label}
                      className={cn("ep-nav-link", currentActiveLabel === item.label && "is-active")}
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  );
                }

                const isOpen = open === item.label;

                return (
                  <div
                    key={item.label}
                    className="ep-nav-dropdown"
                    onPointerEnter={(event) => event.pointerType === "mouse" && handleMenuEnter(item.label)}
                    onPointerLeave={(event) => event.pointerType === "mouse" && handleMenuLeave()}
                    onPointerDown={(event) => {
                      touchFocusRef.current = event.pointerType !== "mouse";
                    }}
                    onFocus={() => {
                      // Toque já foca o botão antes do clique; abrir aqui faria o clique fechar logo em seguida.
                      if (touchFocusRef.current) {
                        touchFocusRef.current = false;
                        return;
                      }
                      handleMenuEnter(item.label);
                    }}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) handleMenuLeave();
                    }}
                  >
                    <button
                      type="button"
                      className={cn("ep-nav-link", currentActiveLabel === item.label && "is-active", isOpen && "is-open")}
                      aria-expanded={isOpen}
                      onClick={() => (isOpen ? closeMenuImmediately() : handleMenuEnter(item.label))}
                    >
                      {item.label}
                      <ChevronDown size={14} className="ep-nav-chevron" />
                    </button>

                    {isOpen ? (
                      <div
                        className={cn("ep-mega-menu", item.label === text.navDestinations ? "ep-mega-menu--destinations" : "ep-mega-menu--modalities")}
                        onMouseEnter={() => handleMenuEnter(item.label)}
                        onMouseLeave={handleMenuLeave}
                      >
                        <div className="ep-mega-menu__container">
                          <div className="ep-mega-menu__columns">
                            {/* Main Options Grid */}
                            <div className="ep-mega-menu__main-col">
                              <span className="ep-mega-menu__section-label">
                                {item.label === text.navDestinations ? text.megaDestSectionLabel : text.megaModSectionLabel}
                              </span>
                              <div className="ep-mega-menu__grid">
                                {item.children?.map((child) => {
                                  const ChildIcon = child.icon ?? ArrowRight;
                                  const isLuxury = child.highlight || child.label === "PetLuxo";
                                  const isColSpan2 = child.colSpan === 2;
                                  const isFullWidth = child.colSpan === 3 || child.colSpan === -1;
                                  return (
                                    <a
                                      key={child.label}
                                      href={child.href}
                                      className={cn(
                                        "ep-mega-menu__item",
                                        isLuxury && "ep-mega-menu__item--luxury",
                                        isColSpan2 && "ep-mega-menu__item--span-2",
                                        isFullWidth && "ep-mega-menu__item--span-all"
                                      )}
                                      onClick={(event) => {
                                        closeMenuImmediately();
                                        if (child.action === "analysis") { event.preventDefault(); openPrimaryCta(); }
                                      }}
                                    >
                                      <span className={cn("ep-mega-menu__icon", isLuxury && "ep-mega-menu__icon--luxury")}>
                                        {child.flagSrc ? (
                                          <img loading="lazy" decoding="async" src={child.flagSrc} alt="" aria-hidden="true" />
                                        ) : (
                                          <ChildIcon size={18} />
                                        )}
                                      </span>
                                      <div className="ep-mega-menu__item-info">
                                        <div className="ep-mega-menu__item-head">
                                          <b>{child.label}</b>
                                          <div className="ep-mega-menu__badges-wrap">
                                            {extractBadges(child).map((b, i) => (
                                              <span
                                                key={i}
                                                className={cn(
                                                  isLuxury
                                                    ? (i === 0 ? "ep-mega-menu__badge--luxury" : "ep-mega-menu__badge--luxury-subtle")
                                                    : (i === 0 ? "ep-mega-menu__badge--subtle" : "ep-mega-menu__badge--secondary")
                                                )}
                                              >
                                                {isLuxury && i === 0 ? <Sparkles size={9} aria-hidden="true" /> : null}
                                                {b}
                                              </span>
                                            ))}
                                          </div>
                                        </div>
                                        {child.description ? <small>{child.description}</small> : null}
                                      </div>
                                    </a>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Promotional / Conversion Column */}
                            {item.promoAction ? (
                              <div className="ep-mega-menu__promo-col">
                                <span className="ep-mega-menu__section-label">
                                  {item.label === text.navDestinations ? text.megaDestPromoLabel : text.megaModPromoLabel}
                                </span>
                                <div className="ep-mega-menu__promo-card ep-on-dark">
                                  <div className="ep-mega-menu__promo-top">
                                    {item.promoAction.imageSrc ? (
                                      <div className="ep-mega-menu__promo-media">
                                        <img loading="lazy" decoding="async" src={item.promoAction.imageSrc} alt="" />
                                      </div>
                                    ) : null}
                                    <div className="ep-mega-menu__badges-wrap">
                                      {extractBadges(item.promoAction).map((b, i) => {
                                        const PromoBadgeIcon = item.promoAction?.icon ?? (item.label === text.navDestinations ? Compass : Stethoscope);
                                        return (
                                          <span key={i} className="ep-mega-menu__promo-badge">
                                            <PromoBadgeIcon size={12} aria-hidden="true" />
                                            {b}
                                          </span>
                                        );
                                      })}
                                    </div>
                                    <b>{item.promoAction.title}</b>
                                    <p>{item.promoAction.description}</p>
                                  </div>
                                  <AnalysisButton
                                    type="button"
                                    size="sm"
                                    fullWidth
                                    className="ep-mega-menu__promo-btn"
                                    onClick={() => {
                                      closeMenuImmediately();
                                      openPrimaryCta();
                                    }}
                                  >
                                    {item.promoAction.buttonLabel}
                                  </AnalysisButton>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: WhatsApp + Language + Primary Action */}
          {/* Right: WhatsApp + Language + Primary Action */}
          <div className="ep-site-nav__right">
            <div className="ep-nav-utilities">
              {showLanguage ? <LanguageSelector /> : null}

              {utilityItems.map((item) => {
                const UtilityIcon = item.icon;
                return (
                  <a key={item.label} href={item.href}>
                    {UtilityIcon ? <UtilityIcon size={15} /> : null}
                    {item.label}
                  </a>
                );
              })}
            </div>

            <a
              className="ep-nav-cta ep-ds-button ep-ds-button--analysis ep-ds-button--sm"
              href={resolvedCta.href}
              onClick={(event) => {
                if (onCtaClick || (resolvedCta.href === path("/analise") && isHome)) {
                  event.preventDefault();
                  onCtaClick ? openPrimaryCta() : openMobilePlanner();
                }
              }}
            >
              <span>{resolvedCta.label}</span>
              <i className="ep-nav-cta__glow" aria-hidden="true" />
              <img loading="lazy" decoding="async" className="ep-nav-cta__plane" src="/embarpet-cta-plane-top.webp" alt="" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Right Controls: Language + Fast CTA + Burger Trigger */}
          <div className="ep-site-nav__mobile-controls">
            {showLanguage ? <LanguageSelector compact /> : null}
            <button className="ep-nav-mobile-cta ep-ds-button ep-ds-button--analysis ep-ds-button--sm" type="button" onClick={openPrimaryCta}>
              <span className={cn(mobileCtaShort && "ep-nav-mobile-cta__full")}>{mobileCtaFull}</span>
              {mobileCtaShort ? <span className="ep-nav-mobile-cta__short">{mobileCtaShort}</span> : null}
            </button>
            <button
              className="ep-nav-mobile-toggle ep-ds-icon-button"
              type="button"
              aria-label={mobileOpen ? text.close : nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile Slide Drawer Menu */}
        {mobileOpen ? (
          <div className="ep-mobile-menu">
            <div className="ep-container ep-mobile-menu__inner">
              {/* Navigation Items with Accordions */}
              <div className="ep-mobile-menu__links">
                {navigationItems.map((item) => {
                  const hasSubmenu = Boolean(item.children?.length || item.featuredChildren?.length);
                  const isAccordionOpen = mobileAccordion === item.label;

                  if (!hasSubmenu) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="ep-mobile-menu__direct-link"
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{item.label}</span>
                      </a>
                    );
                  }

                  const allChildren = [
                    ...(item.featuredChildren ?? []),
                    ...(item.children ?? []),
                  ];

                  return (
                    <div key={item.label} className="ep-mobile-menu__accordion">
                      <button
                        type="button"
                        className={cn("ep-mobile-menu__accordion-trigger", isAccordionOpen && "is-open")}
                        onClick={() => setMobileAccordion((curr) => (curr === item.label ? null : item.label))}
                      >
                        <span>{item.label}</span>
                        <ChevronDown size={18} className="ep-mobile-menu__accordion-chevron" />
                      </button>

                      {isAccordionOpen ? (
                        <div className="ep-mobile-menu__accordion-content">
                          {allChildren.map((child) => {
                            const isLuxury = child.highlight || child.label === "PetLuxo";
                            const ChildIcon = child.icon ?? Route;
                            return (
                              <a
                                key={child.label}
                                href={child.href}
                                className={cn("ep-mobile-menu__child-link", isLuxury && "ep-mobile-menu__child-link--luxury")}
                                onClick={(event) => {
                                  setMobileOpen(false);
                                  if (child.action === "analysis") { event.preventDefault(); openPrimaryCta(); }
                                }}
                              >
                                <span className={cn("ep-mobile-menu__child-icon", isLuxury && "ep-mobile-menu__child-icon--luxury")}>
                                  {child.flagSrc ? (
                                    <img loading="lazy" decoding="async" src={child.flagSrc} alt="" aria-hidden="true" />
                                  ) : (
                                    <ChildIcon size={20} />
                                  )}
                                </span>
                                <div>
                                  <div className="ep-mobile-menu__child-title">
                                    <b>{child.label}</b>
                                    <div className="ep-mega-menu__badges-wrap">
                                      {extractBadges(child).map((b, i) => (
                                        <span
                                          key={i}
                                          className={cn(
                                            "ep-mobile-menu__badge",
                                            isLuxury && (i === 0 ? "ep-mobile-menu__badge--luxury" : "ep-mobile-menu__badge--luxury-subtle")
                                          )}
                                        >
                                          {isLuxury && i === 0 ? <Sparkles size={8} aria-hidden="true" /> : null}
                                          {b}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  {child.description ? <small>{child.description}</small> : null}
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {showLanguage ? (
                <div className="ep-mobile-menu__language" role="group" aria-labelledby="ep-mobile-menu-language-label">
                  <span id="ep-mobile-menu-language-label" className="ep-mobile-menu__language-label">{text.language}</span>
                  <div className="ep-mobile-menu__language-options">
                    {languageOptions.filter((option) => publishedLocales.includes(option.code)).map((option) => (
                      <a
                        key={option.code}
                        className={cn("ep-mobile-menu__language-option", locale === option.code && "is-active")}
                        href={localizePath(option.code, window.location.pathname + window.location.search)}
                        hrefLang={option.code}
                        lang={option.code}
                        title={option.label}
                        aria-current={locale === option.code ? "true" : undefined}
                        onClick={() => setMobileOpen(false)}
                      >
                        {option.code === "pt-BR" ? "PT" : option.code === "ja" ? "JA" : option.shortLabel}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Botão de análise preso no pé do menu (48 px no celular). */}
              <div className="ep-mobile-menu__bottom">
                <AnalysisButton type="button" fullWidth className="ep-mobile-menu__cta-btn" onClick={openPrimaryCta}>
                  {resolvedCta.label}
                </AnalysisButton>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}

/**
 * Header com dois modos, decididos pela própria página via `isLp`:
 * institucional (mega-menu completo, padrão do site) ou LP (só âncoras
 * da própria página + 1 CTA, sem link de saída (para tráfego pago).
 */
export function AdaptiveHeader({ logoSrc, isLp, sections, ctaLabel, onCtaClick, overlay, activeLabel }: {
  logoSrc: string;
  isLp: boolean;
  sections: NavigationLink[];
  ctaLabel: string;
  onCtaClick: () => void;
  overlay?: boolean;
  activeLabel?: string;
}) {
  // Modo anúncio: cartão que levaria a outra página abre a análise desta (lp-mode.ts).
  useEffect(() => {
    const open = () => onCtaClick();
    window.addEventListener(OPEN_ANALYSIS_EVENT, open);
    return () => window.removeEventListener(OPEN_ANALYSIS_EVENT, open);
  }, [onCtaClick]);
  return isLp
    ? <SiteHeader logoSrc={logoSrc} overlay={overlay} items={sections} cta={{ label: ctaLabel, href: "#planejar" }} showMobileJourney={false} mobileCtaLabel={ctaLabel} onCtaClick={onCtaClick} />
    : <SiteHeader logoSrc={logoSrc} overlay={overlay} activeLabel={activeLabel} cta={{ label: ctaLabel, href: "#planejar" }} mobileCtaLabel={ctaLabel} onCtaClick={onCtaClick} />;
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="ep-breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.label}>
          {index ? <i aria-hidden="true">/</i> : null}
          {item.href ? <a href={item.href}>{item.label}</a> : <b aria-current="page">{item.label}</b>}
        </span>
      ))}
    </nav>
  );
}

