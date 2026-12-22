"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { clearTravelAnswers, loadFormDraft, markAnalysisSent, saveFormDraft } from "../../lib/maya-memory";
import { loadTravelRecord, normalizeBreed, saveTravelRecord, type RecordPet, type TravelRecord } from "../../lib/travel-record";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  AlertTriangle,
  Bird,
  CalendarDays,
  Cat,
  Check,
  ChevronDown,
  CircleAlert,
  CircleHelp,
  Dog,
  MapPin,
  Loader2,
  Minus,
  Plane,
  PlaneTakeoff,
  Plus,
  Rabbit,
  Send,
  UserRound,
  type EpIcon,
} from "../../design-system/embarpet-icons";
import { submitLead, type PublicLead } from "../../lead-contract";
import { LeadConsentText } from "./lead-consent-text";
import { getAttribution } from "../../lib/attribution";
import { PRIVACY_POLICY_APPROVED } from "../../features/privacy/privacy-policy";
import {
  resolveCountryCode,
  useCountrySuggestions,
} from "../../hooks/use-country-suggestions";
import { trackConversionEvent } from "../../lib/analytics";
import { panelStep } from "../../lib/panel";
import { CountryFlag } from "./country-flag";
import { useLocale } from "../../i18n/locale";
import { ACCEPT_ALL, ONLY_NECESSARY, readConsent, saveConsent } from "../../lib/consent";

/** 0 = "sair ou vir para o Brasil" (só no fluxo que começa pela rota). */
type Step = 0 | 1 | 2 | 3 | 4;
/** Toda viagem passa pelo Brasil: exportação (sai do Brasil) ou importação (chega no Brasil). */
type Direction = "export" | "import" | "";
const directionFromRoute = (route: Partial<RouteData>): Direction =>
  route.originCode === "BR" ? "export" : route.destinationCode === "BR" ? "import" : "";
/** Um lado estrangeiro já escolhido (CTA de destino, hero) completa o outro lado com Brasil. */
function withBrazilCounterpart(route: RouteData): RouteData {
  if (route.destinationCode && route.destinationCode !== "BR" && !route.origin) return { ...route, origin: "Brasil", originCode: "BR" };
  if (route.originCode && route.originCode !== "BR" && !route.destination) return { ...route, destination: "Brasil", destinationCode: "BR" };
  return route;
}
type PetKind = "Cachorro" | "Gato" | "Roedor" | "Exótico" | "Outro";
type PetDetail = {
  kind: PetKind;
  name?: string;
  breed: string;
  weight: string;
};
type RouteData = {
  origin: string;
  destination: string;
  period: string;
  originCode?: string;
  destinationCode?: string;
};

/** Rascunho do diagnóstico: fechar o modal, trocar de app ou fechar a aba não apaga o que a pessoa já preencheu (7 dias). */
type FlowDraft = {
  step: Step;
  direction?: Direction;
  firstKind: PetKind | "";
  hasMultiplePets: boolean;
  petCounts: Partial<Record<PetKind, number>>;
  otherPets: string[];
  route: RouteData;
  pets: PetDetail[];
  contact: { name: string; phone: string };
  phoneCountryCode: string;
  hasSpecificDate: boolean;
};
const petIsComplete = (pet: PetDetail) => Boolean(pet.breed && pet.weight);
/** Primeira etapa que ainda falta responder. */
function firstMissingStep({ direction, route, pets, routeFirst }: Pick<FlowDraft, "direction" | "route" | "pets"> & { routeFirst: boolean }): Step {
  const routeDone = Boolean(route.origin && route.destination && route.period);
  const petsDone = pets.length > 0 && pets.every((pet) => pet.kind !== "Outro" || pet.breed);
  if (routeFirst && !direction) return 0;
  if (routeFirst && !routeDone) return 2;
  if (!petsDone) return 1;
  if (!routeDone) return 2;
  return pets.every(petIsComplete) ? 4 : 3;
}
const countKinds = (pets: Pick<PetDetail, "kind">[]) =>
  pets.reduce<Partial<Record<PetKind, number>>>((counts, { kind }) => ({ ...counts, [kind]: (counts[kind] ?? 0) + 1 }), {});

/** Respostas dadas à Maya, no formato do pop-up (Igor, 22/12/2026). */
function draftFromRecord(record: TravelRecord, routeFirst: boolean): FlowDraft {
  const pets: PetDetail[] = record.pets.map(({ kind, breed, weight, name }) => ({ kind: kind === "Ave" ? "Exótico" : kind, breed: normalizeBreed(breed), weight, name }));
  const route: RouteData = { origin: record.origin, destination: record.destination, originCode: record.originCode, destinationCode: record.destinationCode, period: normalizeTravelPeriod(record.period) };
  const direction = directionFromRoute(route);
  const knownPhoneCountry = phoneCountries.some((country) => country.code === record.contact.phoneCountryCode);
  return {
    step: firstMissingStep({ direction, route, pets, routeFirst }),
    direction,
    firstKind: pets[0]?.kind ?? "",
    hasMultiplePets: pets.length > 1,
    petCounts: pets.length > 1 ? countKinds(pets) : {},
    otherPets: pets.filter((pet) => pet.kind === "Outro").map((pet) => pet.breed),
    route,
    pets,
    contact: { name: record.contact.name, phone: knownPhoneCountry ? record.contact.phone : "" },
    phoneCountryCode: knownPhoneCountry ? record.contact.phoneCountryCode : "BR",
    hasSpecificDate: /^\d{4}-\d{2}-\d{2}$/.test(route.period),
  };
}
/** Pets escolhidos até agora, mesmo antes de a etapa de detalhes criar a lista. */
function petsFromDraft({ firstKind, hasMultiplePets, petCounts, otherPets, pets }: FlowDraft): RecordPet[] {
  const chosen = hasMultiplePets ? petCounts : firstKind ? { [firstKind]: 1 } : {};
  const kinds = Object.entries(chosen).flatMap(([kind, count]) => Array.from({ length: count ?? 0 }, () => kind as PetKind));
  const counts = countKinds(pets);
  const upToDate = kinds.length === pets.length && Object.entries(chosen).every(([kind, count]) => (counts[kind as PetKind] ?? 0) === count);
  let otherIndex = 0;
  return upToDate
    ? pets.map((pet) => ({ ...pet, breed: pet.kind === "Outro" ? pet.breed || otherPets[otherIndex++]?.trim() || "" : pet.breed }))
    : kinds.map((kind) => ({ kind, breed: kind === "Outro" ? (otherPets[otherIndex++] ?? "").trim() : "", weight: "" }));
}

function readDraft({ initialRoute, pageRoute, routeFirst, startAtPet }: { initialRoute?: Partial<RouteData>; pageRoute: RouteData; routeFirst: boolean; startAtPet: boolean }): { draft?: FlowDraft; from?: TravelRecord["source"] } {
  if (typeof window === "undefined") return {};
  const record = loadTravelRecord();
  const from = record?.source === "chat" ? "chat" : "modal";
  const saved = record && from === "chat" ? draftFromRecord(record, routeFirst) : loadFormDraft<FlowDraft>();
  if (!saved?.route || !Array.isArray(saved.pets)) return {};
  // Vale a resposta mais recente: um CTA ou formulário com outra rota troca a rota e mantém os pets e o contato.
  const differs = (["origin", "destination"] as const).some((field) => {
    if (!initialRoute?.[field]) return false;
    const code = pageRoute[`${field}Code`];
    return code ? code !== saved.route[`${field}Code`] : pageRoute[field] !== saved.route[field];
  });
  const newPeriod = initialRoute?.period ? pageRoute.period : "";
  if (!differs && (!newPeriod || newPeriod === saved.route.period) && !(startAtPet && (saved.step === 0 || saved.step === 2))) return { draft: saved, from };
  const route = { ...(differs ? pageRoute : saved.route), period: newPeriod || saved.route.period };
  const direction = directionFromRoute(route);
  const next = { ...saved, route, direction, hasSpecificDate: /^\d{4}-\d{2}-\d{2}$/.test(route.period) };
  const missing = firstMissingStep({ ...next, routeFirst });
  // Rota trocada pela página: a pessoa confere a rota antes de seguir.
  return { draft: { ...next, step: routeFirst && differs && !startAtPet && missing !== 0 ? 2 : missing }, from };
}

const phoneCountries = [
  { code: "BR", dial: "+55", name: "Brasil" },
  { code: "PT", dial: "+351", name: "Portugal" },
  { code: "US", dial: "+1", name: "Estados Unidos" },
  { code: "ES", dial: "+34", name: "Espanha" },
  { code: "FR", dial: "+33", name: "França" },
  { code: "AR", dial: "+54", name: "Argentina" },
  { code: "UY", dial: "+598", name: "Uruguai" },
  { code: "PY", dial: "+595", name: "Paraguai" },
];

const dialFromOrigin = (origin: string) =>
  phoneCountries.find((country) =>
    origin.toLocaleLowerCase().includes(country.name.toLocaleLowerCase()),
  ) ?? phoneCountries[0];

const petKinds: { label: PetKind; icon: EpIcon }[] = [
  { label: "Cachorro", icon: Dog },
  { label: "Gato", icon: Cat },
  { label: "Roedor", icon: Rabbit },
  { label: "Exótico", icon: Bird },
];

/** Nomes curtos das 5 etapas do pop-up, na ordem em que aparecem. */
const JOURNEY_LABELS = ["Viagem", "País", "Pets", "Detalhes", "Contato"] as const;
const URGENT_PERIOD = "Em menos de 30 dias";
const LATER_PERIOD = "Mais de 6 meses ou sem data";
const travelPeriodOptions = [URGENT_PERIOD, "Dentro de 1 a 3 meses", "De 3 a 6 meses", LATER_PERIOD];

// Raças de focinho curto: várias companhias têm regra própria, então o fluxo avisa sem prometer nada.
const BRACHYCEPHALIC = /buldog|bulldog|pug|boxer|shih|lhasa|pequin|pekin|boston|cavalier|dogue|chow|persa|himalai|ex[oó]tico de pelo curto|exotic/;
const isBrachycephalic = (breed: string) =>
  BRACHYCEPHALIC.test(breed.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase());
const breedPlaceholder: Partial<Record<PetKind, string>> = {
  Cachorro: "Ex.: Shih-tzu, Golden",
  Gato: "Ex.: Persa, Siamês",
  Roedor: "Ex.: Hamster, Chinchila",
};

// Valores que chegam de outros CTAs (e opções antigas) viram uma das quatro opções.
const normalizedTravelPeriods: Record<string, string> = {
  "Em até 30 dias": URGENT_PERIOD,
  "Em até 30 dias (Urgente)": URGENT_PERIOD,
  "1 a 3 meses": "Dentro de 1 a 3 meses",
  "3 a 6 meses": "De 3 a 6 meses",
  "Mais de 6 meses": LATER_PERIOD,
  "De 6 a 12 meses": LATER_PERIOD,
  "Ainda não sei": LATER_PERIOD,
  "Sem data definida": LATER_PERIOD,
  "Apenas planejando": LATER_PERIOD,
};

const normalizeTravelPeriod = (period: string) => normalizedTravelPeriods[period] ?? period;

const phoneMasks: Record<string, { max: number; format: (digits: string) => string }> = {
  BR: {
    max: 11,
    format: (digits) =>
      digits.length <= 10
        ? digits.replace(/^(\d{0,2})(\d{0,4})(\d{0,4}).*$/, (_, area, first, last) =>
            [area && `(${area}${area.length === 2 ? ")" : ""}`, first, last].filter(Boolean).join(area.length === 2 ? " " : ""),
          ).replace(/(\d{4}) (\d)/, "$1-$2")
        : digits.replace(/^(\d{0,2})(\d{0,5})(\d{0,4}).*$/, (_, area, first, last) =>
            [area && `(${area}${area.length === 2 ? ")" : ""}`, first, last].filter(Boolean).join(area.length === 2 ? " " : ""),
          ).replace(/(\d{5}) (\d)/, "$1-$2"),
  },
  US: { max: 10, format: (digits) => digits.replace(/^(\d{0,3})(\d{0,3})(\d{0,4}).*$/, (_, area, first, last) => [area && `(${area}${area.length === 3 ? ")" : ""}`, first, last].filter(Boolean).join(area.length === 3 ? " " : "")).replace(/(\d{3}) (\d)/, "$1-$2") },
  PT: { max: 9, format: (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim() },
  ES: { max: 9, format: (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim() },
  FR: { max: 9, format: (digits) => digits.replace(/(\d)(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2}).*$/, (_, a, b, c, d, e) => [a, b, c, d, e].filter(Boolean).join(" ")) },
  AR: { max: 10, format: (digits) => digits.replace(/^(\d{0,2})(\d{0,4})(\d{0,4}).*$/, (_, area, first, last) => [area, first, last].filter(Boolean).join(" ")).replace(/(\d{4}) (\d)/, "$1-$2") },
  UY: { max: 8, format: (digits) => digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim() },
  PY: { max: 9, format: (digits) => digits.replace(/(\d{3})(?=\d)/g, "$1 ").trim() },
};

const formatPhoneNumber = (value: string, countryCode: string) => {
  let digits = value.replace(/\D/g, "");
  if (countryCode === "BR" && digits.startsWith("55") && digits.length > 11) {
    digits = digits.substring(2);
  }
  const mask = phoneMasks[countryCode];
  return mask ? mask.format(digits.slice(0, mask.max)) : digits.slice(0, 15).replace(/(\d{3})(?=\d)/g, "$1 ");
};

const normalizePhoneNumber = (value: string, countryCode: string) => {
  let digits = value.replace(/\D/g, "");
  if (countryCode === "BR" && digits.startsWith("55") && digits.length > 11) {
    digits = digits.substring(2);
  }
  return digits.slice(0, phoneMasks[countryCode]?.max ?? 15);
};

const formatWeight = (value: string) => {
  const normalized = value.replace(/[^\d,.]/g, "").replace(".", ",");
  if (!normalized) return "";
  const [whole = "", ...decimal] = normalized.split(",");
  const integer = whole.slice(0, 3) || "0";
  const fraction = decimal.join("").slice(0, 2);
  return normalized.includes(",") ? `${integer},${fraction}` : integer;
};

export function DiagnosticFlow({
  onComplete,
  onRouteChange,
  initialRoute,
  routeFirst = false,
  startAtPet = false,
  integrated = false,
  analyticsSource = routeFirst ? "mobile_header" : "hero_form",
}: {
  onComplete?: (lead: PublicLead) => void;
  onRouteChange?: (route: RouteData) => void;
  initialRoute?: Partial<RouteData>;
  routeFirst?: boolean;
  startAtPet?: boolean;
  integrated?: boolean;
  analyticsSource?: string;
}) {
  const { path, text, locale } = useLocale();
  const initialRouteData = (): RouteData => withBrazilCounterpart({
    origin: initialRoute?.origin ?? "",
    destination: initialRoute?.destination ?? "",
    period: normalizeTravelPeriod(initialRoute?.period ?? ""),
    originCode: initialRoute?.originCode ?? resolveCountryCode(initialRoute?.origin ?? "", locale),
    destinationCode: initialRoute?.destinationCode ?? resolveCountryCode(initialRoute?.destination ?? "", locale),
  });
  const [{ draft, from: resumedFrom }] = useState(() => readDraft({ initialRoute, pageRoute: initialRouteData(), routeFirst, startAtPet }));
  // O pop-up começa com uma pergunta só (sair ou vir para o Brasil, pedido do Igor em 15/12/2026);
  // se a página já trouxe o país, pula direto para a rota. O formulário da hero desktop preserva a ordem original.
  const firstStep = (): Step => (routeFirst && !startAtPet ? (directionFromRoute(initialRouteData()) ? 2 : 0) : 1);
  const [direction, setDirection] = useState<Direction>(() => draft?.direction ?? directionFromRoute(draft?.route ?? initialRouteData()));
  const [step, setStep] = useState<Step>(() => {
    if (!draft) return firstStep();
    // Rascunho antigo parado na rota sem saber o sentido volta para a primeira pergunta.
    if (routeFirst && draft.step === 2 && !(draft.direction ?? directionFromRoute(draft.route))) return 0;
    return draft.step;
  });
  const [firstKind, setFirstKind] = useState<PetKind | "">(draft?.firstKind ?? "");
  const [hasMultiplePets, setHasMultiplePets] = useState(draft?.hasMultiplePets ?? false);
  const [petCounts, setPetCounts] = useState<Partial<Record<PetKind, number>>>(
    draft?.petCounts ?? {},
  );
  const [otherPets, setOtherPets] = useState<string[]>(draft?.otherPets ?? []);
  const [isChoosingOtherSpecies, setIsChoosingOtherSpecies] = useState(false);
  // Rascunho retomado: avisa e deixa recomeçar, em vez de cair na etapa salva em silêncio.
  const [resumed, setResumed] = useState(Boolean(draft));
  const [editingOtherSpecies, setEditingOtherSpecies] = useState<string | null>(null);
  const [otherSpeciesDraft, setOtherSpeciesDraft] = useState("");
  const [otherSpeciesQuantity, setOtherSpeciesQuantity] = useState(1);
  const [route, setRoute] = useState<RouteData>(() => draft ? { ...draft.route, period: normalizeTravelPeriod(draft.route.period) } : initialRouteData());
  const [pets, setPets] = useState<PetDetail[]>(draft?.pets ?? []);
  const [activePetDetail, setActivePetDetail] = useState(() => (draft?.step === 3 ? Math.max(0, draft.pets.findIndex((pet) => !petIsComplete(pet))) : 0));
  // Erros aparecem no próprio campo (ou no título da pergunta) depois que a pessoa tenta seguir (pedido do Igor, 16/12/2026).
  const [showErrors, setShowErrors] = useState(false);
  const flagErrors = () => setShowErrors(true);
  const [contact, setContact] = useState(draft?.contact ?? { name: "", phone: "" });
  const [website, setWebsite] = useState("");
  const [phoneCountry, setPhoneCountry] = useState(
    phoneCountries.find((country) => country.code === draft?.phoneCountryCode) ?? phoneCountries[0],
  );
  const [phoneCountryOpen, setPhoneCountryOpen] = useState(false);
  const [hasSpecificDate, setHasSpecificDate] = useState(draft?.hasSpecificDate ?? false);
  const lastSaved = useRef<string | null>(null);
  const hasTrackedResume = useRef(false);
  useEffect(() => {
    const next: FlowDraft = { step, direction, firstKind, hasMultiplePets, petCounts, otherPets, route, pets, contact, phoneCountryCode: phoneCountry.code, hasSpecificDate };
    // Abrir e fechar sem responder não grava nada, nem por cima do que veio da Maya.
    const serialized = JSON.stringify(next);
    if (lastSaved.current === serialized) return;
    const opening = lastSaved.current === null;
    lastSaved.current = serialized;
    if (opening && draft) return;
    if (resumed && resumedFrom === "chat" && !hasTrackedResume.current) {
      hasTrackedResume.current = true;
      trackConversionEvent("resume_continued", { source: analyticsSource, from: "chat", to: "modal" });
    }
    const page = initialRouteData();
    const answered = Boolean(firstKind || pets.length || contact.name || contact.phone || route.period
      || direction !== directionFromRoute(page) || route.origin !== page.origin || route.destination !== page.destination);
    if (!answered) return;
    saveFormDraft(next);
    saveTravelRecord({
      v: 1,
      source: "modal",
      origin: route.origin,
      destination: route.destination,
      originCode: route.originCode ?? resolveCountryCode(route.origin, locale),
      destinationCode: route.destinationCode ?? resolveCountryCode(route.destination, locale),
      period: route.period,
      pets: petsFromDraft(next),
      contact: { ...contact, email: "", phoneCountryCode: phoneCountry.code },
    });
  }, [step, direction, firstKind, hasMultiplePets, petCounts, otherPets, route, pets, contact, phoneCountry, hasSpecificDate]);
  useEffect(() => {
    if (draft && resumedFrom === "chat") trackConversionEvent("resume_offered", { source: analyticsSource, from: "chat", to: "modal" });
  }, []);
  // Painel do site: até onde a pessoa chegou (só o nome da etapa, nunca a resposta).
  const openedAt = useRef(step);
  useEffect(() => { if (draft) panelStep("return", "offered"); }, []);
  useEffect(() => {
    if (draft && step !== openedAt.current) panelStep("return", "continued");
    if (step === 1 && routeFirst) panelStep("form", "route");
    if (step === 3) panelStep("form", "pets");
    if (step === 4) panelStep("form", "contact");
  }, [step]);
  const hasTrackedStart = useRef(false);
  useEffect(() => setShowErrors(false), [step, activePetDetail, isChoosingOtherSpecies]);
  // Prazo curto: com a altura fixa, o aviso pode ficar abaixo da dobra; rola até ele.
  const urgentNoteRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (route.period === URGENT_PERIOD) urgentNoteRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [route.period]);
  const otherPetCount = petCounts.Outro ?? 0;
  const totalOtherPets = hasMultiplePets
    ? otherPetCount
    : firstKind === "Outro"
      ? 1
      : 0;
  const identifiedOtherPets = otherPets.filter((pet) => pet.trim()).length;
  const otherSpecies = Array.from(
    otherPets.reduce((species, name) => {
      const normalized = name.trim();
      if (!normalized) return species;
      species.set(normalized, (species.get(normalized) ?? 0) + 1);
      return species;
    }, new Map<string, number>()),
  ).map(([name, count]) => ({ name, count }));
  const selectedPetCount = hasMultiplePets
    ? Object.values(petCounts).reduce((total, count) => total + (count ?? 0), 0)
    : firstKind
      ? 1
      : 0;
  const trackStart = () => {
    if (hasTrackedStart.current) return;
    hasTrackedStart.current = true;
    if (analyticsSource === "analysis_page") panelStep("form", "opened");
    trackConversionEvent("analysis_started", {
      source: analyticsSource,
      route_first: routeFirst,
    });
  };
  const go = (next: Step) => {
    if (next === 4)
      trackConversionEvent("pets_completed", {
        source: analyticsSource,
        pet_count: pets.length,
        species: pets.map((pet) => pet.kind).join(","),
      });
    setStep(next);
  };
  const isBrazil = (name: string, code?: string) =>
    (code ?? resolveCountryCode(name, locale)) === "BR";
  const hasValidInternationalRoute = () => {
    const originIsBrazil = isBrazil(route.origin, route.originCode);
    const destinationIsBrazil = isBrazil(route.destination, route.destinationCode);
    return Boolean(route.origin && route.destination) && originIsBrazil !== destinationIsBrazil;
  };
  const setRouteField = (field: keyof RouteData, value: string) => {
    if (value.trim()) trackStart();
    setRoute((current) => ({
      ...current,
      [field]: value,
      ...(field === "origin" ? { originCode: resolveCountryCode(value, locale) } : {}),
      ...(field === "destination" ? { destinationCode: resolveCountryCode(value, locale) } : {}),
    }));
    if (field === "origin") setPhoneCountry(dialFromOrigin(value));
  };
  const setRouteCountry = (
    field: "origin" | "destination",
    name: string,
    code?: string,
  ) => {
    if (name.trim()) trackStart();
    setRoute((current) => {
      const selectedCode = code ?? resolveCountryCode(name, locale);
      const selectedIsBrazil = isBrazil(name, selectedCode);
      const counterpart = field === "origin" ? "destination" : "origin";
      const counterpartCode = field === "origin" ? "destinationCode" : "originCode";
      const next = {
        ...current,
        [field]: name,
        [field === "origin" ? "originCode" : "destinationCode"]: selectedCode,
      };

      // Toda análise é internacional: Brasil ↔ outro país. Ao selecionar um
      // país estrangeiro, o outro lado da rota vira Brasil automaticamente.
      if (selectedCode && !selectedIsBrazil) {
        return { ...next, [counterpart]: "Brasil", [counterpartCode]: "BR" };
      }
      if (selectedCode === "BR" && isBrazil(String(next[counterpart] ?? ""), String(next[counterpartCode] ?? "") || undefined)) {
        return { ...next, [counterpart]: "", [counterpartCode]: undefined };
      }
      return next;
    });
    if (field === "origin") setPhoneCountry(dialFromOrigin(name));
  };
  const updateKindCount = (kind: PetKind, count: number) =>
    setPetCounts((current) => ({
      ...current,
      [kind]: Math.max(0, Math.min(count, 4)),
    }));
  const enableMultiple = () => {
    setHasMultiplePets(true);
    setPetCounts(firstKind ? { [firstKind]: 1 } : {});
  };
  const disableMultiple = () => {
    setHasMultiplePets(false);
    setPetCounts({});
  };
  const toggleOther = () => {
    if (hasMultiplePets) {
      const count = petCounts.Outro ?? 0;
      updateKindCount("Outro", count ? 0 : 1);
      if (!firstKind && !count) setFirstKind("Outro");
      setOtherPets(count ? [] : [""]);
      return;
    }
    if (firstKind === "Outro") {
      setFirstKind("");
      setOtherPets([]);
      return;
    }
    setFirstKind("Outro");
    setOtherPets([""]);
  };
  const selectSinglePet = (kind: PetKind) => {
    trackStart();
    setFirstKind(kind);
    setPets([{ kind, breed: "", weight: "" }]);
  };
  const changeMultiCount = (kind: PetKind, nextCount: number) => {
    updateKindCount(kind, nextCount);
    if (kind === "Outro") {
      const count = Math.max(0, Math.min(nextCount, 4));
      setOtherPets((current) =>
        Array.from({ length: count }, (_, index) => current[index] ?? ""),
      );
    }
    if (nextCount > 0 && !firstKind) setFirstKind(kind);
  };
  const beginOtherSpeciesStep = () => {
    setEditingOtherSpecies(null);
    setOtherSpeciesDraft("");
    setOtherSpeciesQuantity(1);
    setIsChoosingOtherSpecies(true);
  };
  const editOtherSpecies = (name: string, count: number) => {
    setEditingOtherSpecies(name);
    setOtherSpeciesDraft(name);
    setOtherSpeciesQuantity(count);
  };
  const saveOtherSpecies = () => {
    const name = otherSpeciesDraft.trim();
    if (!name || !totalOtherPets) return;
    const remaining = otherPets.filter(
      (pet) => !editingOtherSpecies || pet.trim() !== editingOtherSpecies,
    );
    const available = totalOtherPets - remaining.filter((pet) => pet.trim()).length;
    const quantity = Math.max(1, Math.min(otherSpeciesQuantity, available));
    setOtherPets(
      [...remaining.filter((pet) => pet.trim()), ...Array(quantity).fill(name)].slice(
        0,
        totalOtherPets,
      ),
    );
    setEditingOtherSpecies(null);
    setOtherSpeciesDraft("");
    setOtherSpeciesQuantity(1);
  };
  const removeOtherSpecies = () => {
    if (!editingOtherSpecies) return;
    setOtherPets((current) =>
      current.filter((pet) => pet.trim() !== editingOtherSpecies),
    );
    setEditingOtherSpecies(null);
    setOtherSpeciesDraft("");
    setOtherSpeciesQuantity(1);
  };
  const createPetsFromKinds = () => {
    const selected = Object.entries(petCounts).flatMap(([kind, count]) =>
      Array.from({ length: count ?? 0 }, (_, index) => ({
        kind: kind as PetKind,
        breed: kind === "Outro" ? (otherPets[index] ?? "") : "",
        weight: "",
      })),
    );
    setPets(
      selected.length
        ? selected
        : [
            {
              kind: firstKind as PetKind,
              breed: firstKind === "Outro" ? (otherPets[0] ?? "") : "",
              weight: "",
            },
          ],
    );
    setActivePetDetail(0);
  };
  const advancePets = () => {
    if (!hasMultiplePets && firstKind === "Outro") {
      createPetsFromKinds();
      go(routeFirst ? 3 : 2);
      return;
    }
    if (totalOtherPets > 0) {
      beginOtherSpeciesStep();
      return;
    }
    createPetsFromKinds();
    go(routeFirst ? 3 : 2);
  };
  const changePet = (index: number, field: keyof PetDetail, value: string) =>
    setPets((current) =>
      current.map((pet, petIndex) =>
        petIndex === index ? ({ ...pet, [field]: value } as PetDetail) : pet,
      ),
    );
  const chooseDirection = (next: Exclude<Direction, "">) => {
    trackStart();
    trackConversionEvent("direction_selected", { source: analyticsSource, direction: next });
    setDirection(next);
    setRoute((current) => {
      const foreign = next === "export"
        ? (current.destinationCode && current.destinationCode !== "BR" ? { name: current.destination, code: current.destinationCode } : undefined)
        : (current.originCode && current.originCode !== "BR" ? { name: current.origin, code: current.originCode } : undefined)
          ?? (current.destinationCode && current.destinationCode !== "BR" ? { name: current.destination, code: current.destinationCode } : undefined);
      return next === "export"
        ? { ...current, origin: "Brasil", originCode: "BR", destination: foreign?.name ?? "", destinationCode: foreign?.code }
        : { ...current, destination: "Brasil", destinationCode: "BR", origin: foreign?.name ?? "", originCode: foreign?.code };
    });
    setPhoneCountry(phoneCountries[0]);
    go(2);
  };
  const advanceRoute = () => {
    trackConversionEvent("route_completed", {
      source: analyticsSource,
      has_origin: Boolean(route.origin),
      has_destination: Boolean(route.destination),
      travel_period: route.period,
    });
    onRouteChange?.(route);
    go(routeFirst ? 1 : 3);
  };
  /** Erro de um lado da rota, para mostrar embaixo do próprio campo. */
  const countryFieldError = (field: "origin" | "destination") => {
    const value = route[field].trim();
    const code = route[field === "origin" ? "originCode" : "destinationCode"] ?? resolveCountryCode(route[field], locale);
    if (!value) return field === "destination" ? "Escreva o país de destino" : "Escreva o país de origem";
    if (!code) return "Escolha o país na lista";
    if (route.origin && route.destination && !hasValidInternationalRoute()) return "Escolha um país fora do Brasil";
    return undefined;
  };
  const originError = showErrors ? countryFieldError("origin") : undefined;
  const destinationError = showErrors ? countryFieldError("destination") : undefined;
  const periodError = showErrors && !route.period ? "Escolha quando pretende viajar" : undefined;
  const petKindError = showErrors
    ? hasMultiplePets
      ? (Object.values(petCounts).every((count) => !count) ? "Indique quantos pets de cada tipo vão viajar" : undefined)
      : (!firstKind ? "Escolha quem vai viajar" : undefined)
    : undefined;
  const otherAnimalError = showErrors && !hasMultiplePets && firstKind === "Outro" && !otherPets[0]?.trim() ? "Escreva qual é o animal" : undefined;
  const activePet = pets[activePetDetail];
  const breedError = showErrors && !activePet?.breed ? "Escreva a raça ou marque a opção abaixo" : undefined;
  const weightError = showErrors && !activePet?.weight ? "Escreva o peso em kg" : undefined;
  const nameError = showErrors && !contact.name.trim() ? "Escreva seu nome" : undefined;
  // Diz exatamente o que falta na rota, em vez de "Preencha as informações" com tudo preenchido.
  const routeProblem = () => {
    if (!route.origin.trim() && !route.destination.trim()) return "Informe a origem e o destino.";
    if (!route.origin.trim()) return "Informe de qual país o pet parte.";
    if (!route.destination.trim()) return "Informe para qual país o pet vai.";
    const originCode = route.originCode ?? resolveCountryCode(route.origin, locale);
    const destinationCode = route.destinationCode ?? resolveCountryCode(route.destination, locale);
    if (!originCode) return `Não encontramos “${route.origin}”. Escolha a origem na lista de países.`;
    if (!destinationCode) return `Não encontramos “${route.destination}”. Escolha o destino na lista de países.`;
    if (!hasValidInternationalRoute()) return "A rota precisa ter o Brasil na origem ou no destino.";
    if (!route.period) return "Escolha quando pretende viajar.";
    return undefined;
  };
  const phoneMinDigits = phoneCountry.code === "BR" ? 10 : (phoneMasks[phoneCountry.code]?.max ?? 8);
  const phoneIsComplete = contact.phone.length >= phoneMinDigits;
  const phoneError = showErrors && !phoneIsComplete
    ? (contact.phone ? "Número incompleto: confira o DDD e os dígitos" : "Escreva seu WhatsApp com DDD")
    : undefined;
  const swapRoute = () => {
    const nextOrigin = route.destination;
    setRoute((current) => ({
      ...current,
      origin: current.destination,
      destination: current.origin,
      originCode: current.destinationCode,
      destinationCode: current.originCode,
    }));
    setPhoneCountry(dialFromOrigin(nextOrigin));
  };
  const restart = () => {
    if (resumedFrom === "chat") trackConversionEvent("resume_restarted", { source: analyticsSource, from: "chat", to: "modal" });
    panelStep("return", "restarted");
    // Recomeçar apaga tudo, aqui e na conversa com a Maya.
    clearTravelAnswers();
    setResumed(false);
    setStep(firstStep());
    setDirection(directionFromRoute(initialRouteData()));
    setFirstKind("");
    setHasMultiplePets(false);
    setPetCounts({});
    setOtherPets([]);
    setPets([]);
    setActivePetDetail(0);
    setContact({ name: "", phone: "" });
    setHasSpecificDate(false);
    setRoute(initialRouteData());
  };
  const completing = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const complete = async () => {
    if (completing.current) return;
    completing.current = true;
    setSubmitting(true);
    const lead: PublicLead = {
      source: analyticsSource,
      page: typeof window === "undefined" ? "/" : window.location.pathname,
      ...route,
      species: pets.map((pet) => pet.kind).join(", "),
      size: pets.map((pet) => pet.weight).filter(Boolean).join(", "),
      breed: pets.map((pet) => pet.breed.trim()).filter(Boolean).join(", "),
      petName: pets.map((pet) => pet.name?.trim()).filter(Boolean).join(", "),
      urgent: route.period === URGENT_PERIOD,
      name: contact.name.trim(),
      phone: `${phoneCountry.dial}${contact.phone}`,
      locale,
      attribution: getAttribution(),
      website,
      consent: true,
    };
    // Espera o registro por até 3 s. Falhou ou ainda não respondeu: a /obrigado não promete
    // retorno e põe o WhatsApp (com a mensagem completa) como caminho principal.
    const registration = await Promise.race([
      submitLead(lead).then(() => "ok" as const, () => "falhou" as const),
      new Promise<"pendente">((resolve) => window.setTimeout(() => resolve("pendente"), 3000)),
    ]);
    // Sem nome nem telefone na URL: só dados da viagem.
    const query = new URLSearchParams({
      destino: route.destination,
      origem: route.origin,
      animal: lead.species ?? "Pet",
      prazo: route.period,
      source: analyticsSource,
    });
    if (lead.breed) query.set("raca", lead.breed);
    if (lead.size) query.set("peso", lead.size);
    if (registration !== "ok") query.set("registro", registration);
    // Falhou: guarda o lead só nesta aba para a /obrigado tentar mais uma vez (nada vai para a URL).
    if (registration === "falhou") { try { window.sessionStorage.setItem("ep_lead_retry", JSON.stringify(lead)); } catch { /* sem storage: fica só o WhatsApp */ } }
    trackConversionEvent("form_submitted", {
      source: analyticsSource,
      pet_count: pets.length,
      travel_period: route.period,
    });
    trackConversionEvent("diagnostico_concluido", {
      source: analyticsSource,
      pet_count: pets.length,
      travel_period: route.period,
    });
    trackConversionEvent("lead_created", {
      source: analyticsSource,
      pet_count: pets.length,
      travel_period: route.period,
    });
    trackConversionEvent("analysis_completed", {
      source: analyticsSource,
      resumed_from: resumed && resumedFrom === "chat" ? "chat" : undefined,
      pet_count: pets.length,
      travel_period: route.period,
    });
    onComplete?.(lead);
    // Primeiro nome e nome do pet personalizam a /obrigado. Ficam só nesta aba (sessionStorage),
    // nunca na URL, que vai para o histórico e para as ferramentas de medição.
    try {
      window.sessionStorage.setItem("ep_obrigado", JSON.stringify({ name: (lead.name ?? "").trim().split(/\s+/)[0] ?? "", pet: lead.petName ?? "" }));
    } catch { /* aba anônima sem storage: a página sai sem o nome */ }
    // Análise enviada: a Maya para de chamar e mostra "Sua análise já foi enviada" (Igor, 22/12/2026).
    markAnalysisSent();
    window.location.assign(`${path("/obrigado")}?${query.toString()}`);
  };
  // Ordem do pop-up: sentido (0) → rota (2) → quem viaja (1) → cada pet (3) → contato (4).
  const journeyTotal = routeFirst ? 5 : 4;
  const journeyStep = routeFirst
    ? ({ 0: 1, 2: 2, 1: 3, 3: 4, 4: 5 } as const)[step]
    : Math.max(step, 1);

  return (
    <section
      className={`ep-diagnostic-flow ep-diagnostic-flow--hero ep-diagnostic-flow--step-${step}${integrated ? " ep-diagnostic-flow--integrated" : ""}${routeFirst ? " ep-diagnostic-flow--route-first" : ""}`}
      aria-label="Diagnóstico inicial da viagem"
    >
      {routeFirst ? (
        <header
          className="ep-flow-journey-header"
          aria-label="Resumo atualizado da viagem"
        >
          <div className="ep-flow-journey-progress">
            <span>Etapa {journeyStep} de {journeyTotal}</span>
            <span aria-hidden="true">
              <i style={{ width: `${(journeyStep / journeyTotal) * 100}%` }} />
            </span>
          </div>
          {/* Nomes das etapas: a pessoa vê o caminho inteiro e sente que é curto. */}
          <ol className="ep-flow-journey-steps" aria-label="Etapas da análise">
            {JOURNEY_LABELS.map((label, index) => {
              const position = index + 1;
              const state = position < journeyStep ? "is-done" : position === journeyStep ? "is-current" : "";
              return (
                <li key={label} className={state} aria-current={position === journeyStep ? "step" : undefined}>
                  <span aria-hidden="true">{position < journeyStep ? <Check size={11} strokeWidth={3} /> : position}</span>
                  <b>{label}</b>
                </li>
              );
            })}
          </ol>
          {/* Só aparece com a rota preenchida: o cartão vazio ("Origem > Destino") parecia um campo. */}
          {route.origin && route.destination ? <RoutePreview {...route} petCount={selectedPetCount} onRestart={resumed ? restart : undefined} /> : null}
        </header>
      ) : null}
      {/* Com o cartão da rota no topo, o "Recomeçar" vai dentro dele: a faixa separada roubava altura. */}
      {resumed && !(routeFirst && route.origin && route.destination) ? (
        <p className="ep-flow-resume" role="status">
          <span>Continuando sua análise{route.destination ? ` para ${route.destination}` : ""}.</span>
          <button type="button" onClick={restart}>Recomeçar</button>
        </p>
      ) : null}
      {step === 0 && (
        <div className="ep-flow-card">
          <h2 className="ep-flow-title">
            Seu pet vai sair ou <em>vir para o Brasil?</em>
          </h2>
          <p className="ep-flow-intro">Um toque e a gente segue.</p>
          <div className="ep-pet-choice-grid ep-direction-grid">
            {([
              { value: "export", label: "Sair do Brasil", hint: "Do Brasil para outro país", Icon: PlaneTakeoff },
              { value: "import", label: "Vir para o Brasil", hint: "De outro país para o Brasil", Icon: MapPin },
            ] as const).map(({ value, label, hint, Icon }) => (
              <div className={direction === value ? "ep-pet-choice is-selected" : "ep-pet-choice"} key={value}>
                <button type="button" onClick={() => chooseDirection(value)} aria-pressed={direction === value}>
                  <span className="ep-pet-choice__icon">
                    <Icon size={28} strokeWidth={1.6} />
                  </span>
                  <span>{label}<small>{hint}</small></span>
                </button>
              </div>
            ))}
          </div>
          <p className="ep-direction-note">
            <CircleAlert size={15} aria-hidden="true" />
            <span>A Embarpet faz só viagens internacionais, saindo do Brasil ou chegando ao Brasil. Não atendemos trechos dentro do país.</span>
          </p>
        </div>
      )}
      {step === 1 && !isChoosingOtherSpecies && (
        <div className="ep-flow-card">
          <h2 className="ep-flow-title" tabIndex={-1} data-error-anchor={petKindError ? "" : undefined} aria-describedby={petKindError ? "pet-kind-error" : undefined}>
            Quem <em>vai viajar?</em> <RequiredMark />
          </h2>
          {petKindError ? <FieldError id="pet-kind-error">{petKindError}</FieldError> : null}
          <p className="ep-flow-intro">Comece escolhendo o tipo do seu pet.</p>
          <div
            className={
              hasMultiplePets
                ? "ep-pet-choice-grid ep-pet-choice-grid--multiple"
                : "ep-pet-choice-grid"
            }
          >
            {petKinds.map((pet) => {
              const count = petCounts[pet.label] ?? 0;
              const selected = hasMultiplePets
                ? count > 0
                : firstKind === pet.label;
              const PetIcon = pet.icon;
              return (
                <div
                  className={
                    selected ? "ep-pet-choice is-selected" : "ep-pet-choice"
                  }
                  key={pet.label}
                >
                  <button
                    type="button"
                    onClick={() =>
                      !hasMultiplePets && selectSinglePet(pet.label)
                    }
                    disabled={hasMultiplePets}
                  >
                    <span className="ep-pet-choice__icon">
                      <PetIcon size={28} strokeWidth={1.6} />
                    </span>
                    <span>{pet.label}</span>
                  </button>
                  {hasMultiplePets && selected ? (
                    <Check
                      className="ep-pet-choice__selected"
                      size={15}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  ) : null}
                  {hasMultiplePets ? (
                    <div className="ep-pet-choice__quantity">
                      <button
                        type="button"
                        aria-label={`Diminuir ${pet.label}`}
                        onClick={() => changeMultiCount(pet.label, count - 1)}
                      >
                        <Minus size={12} />
                      </button>
                      <b>{count}</b>
                      <button
                        type="button"
                        aria-label={`Aumentar ${pet.label}`}
                        onClick={() => changeMultiCount(pet.label, count + 1)}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div
            className={
              (hasMultiplePets ? otherPetCount > 0 : firstKind === "Outro")
                ? "ep-other-pet is-selected"
                : "ep-other-pet"
            }
          >
            <div className="ep-other-pet__heading">
              <button
                type="button"
                onClick={toggleOther}
                aria-expanded={
                  hasMultiplePets ? otherPetCount > 0 : firstKind === "Outro"
                }
              >
                <CircleHelp size={17} />
                <span>Outro</span>
              </button>
            </div>
            {/* Um pet só: o nome do animal vai aqui mesmo, sem uma tela a mais. */}
            {!hasMultiplePets && firstKind === "Outro" ? (
              <label className="ep-other-pet__species">
                <span className="sr-only">Qual é o animal?</span>
                <input
                  value={otherPets[0] ?? ""}
                  onChange={(event) => setOtherPets([event.target.value])}
                  maxLength={50}
                  placeholder="Qual animal? Ex.: coelho"
                  autoFocus
                  required
                  aria-invalid={otherAnimalError ? true : undefined}
                  aria-describedby={otherAnimalError ? "other-animal-error" : undefined}
                />
                {otherAnimalError ? <FieldError id="other-animal-error">{otherAnimalError}</FieldError> : null}
              </label>
            ) : null}
            {hasMultiplePets ? (
              <div className="ep-pet-choice__quantity">
                <button
                  type="button"
                  onClick={() => changeMultiCount("Outro", otherPetCount - 1)}
                  aria-label="Diminuir outro animal"
                >
                  <Minus size={12} />
                </button>
                <b>{otherPetCount}</b>
                <button
                  type="button"
                  onClick={() => changeMultiCount("Outro", otherPetCount + 1)}
                  aria-label="Aumentar outro animal"
                >
                  <Plus size={12} />
                </button>
              </div>
            ) : null}
          </div>
          <button
            type="button"
            className="ep-multi-pet-trigger"
            onClick={hasMultiplePets ? disableMultiple : enableMultiple}
          >
            <em>
              {hasMultiplePets
                ? "Não vou viajar com mais de um pet"
                : "Vai viajar com mais de um pet?"}
            </em>
          </button>
          <FlowActions
            back={routeFirst ? () => go(2) : undefined}
            next={advancePets}
            nextLabel="Continuar"
            cookieNote={!routeFirst}
            disabled={
              hasMultiplePets
                ? Object.values(petCounts).every((count) => !count)
                : !firstKind || (firstKind === "Outro" && !otherPets[0]?.trim())
            }
            onInvalid={flagErrors}
          />
        </div>
      )}

      {step === 1 && isChoosingOtherSpecies && (
        <div className="ep-flow-card ep-other-species-step">
          <h2 className="ep-flow-title">
            Quais outros pets <em>vão viajar?</em>
          </h2>
          <p className="ep-flow-intro">
            Identifique cada espécie para montarmos uma análise compatível com todos.
          </p>
          <div className="ep-other-species-summary" aria-live="polite">
            <span>{identifiedOtherPets} de {totalOtherPets} pets identificados</span>
            <i aria-hidden="true"><b style={{ width: `${(identifiedOtherPets / totalOtherPets) * 100}%` }} /></i>
          </div>
          <div className="ep-other-species-chips" aria-label="Espécies adicionadas">
            {otherSpecies.map(({ name, count }) => (
              <button
                type="button"
                className={editingOtherSpecies === name ? "is-active" : ""}
                key={name}
                onClick={() => editOtherSpecies(name, count)}
              >
                <span>{name}</span>
                <b>× {count}</b>
              </button>
            ))}
            {identifiedOtherPets < totalOtherPets ? (
              <button
                type="button"
                className="ep-other-species-chips__add"
                onClick={() => {
                  setEditingOtherSpecies(null);
                  setOtherSpeciesDraft("");
                  setOtherSpeciesQuantity(1);
                }}
              >
                <Plus size={14} aria-hidden="true" /> Adicionar espécie
              </button>
            ) : null}
          </div>
          <div className="ep-other-species-editor">
            <label>
              <span>Espécie</span>
              <input
                value={otherSpeciesDraft}
                onChange={(event) => setOtherSpeciesDraft(event.target.value)}
                maxLength={50}
                placeholder="Ex.: coelho"
                autoFocus
                aria-invalid={showErrors && identifiedOtherPets !== totalOtherPets ? true : undefined}
                aria-describedby={showErrors && identifiedOtherPets !== totalOtherPets ? "other-species-error" : undefined}
              />
              {showErrors && identifiedOtherPets !== totalOtherPets ? <FieldError id="other-species-error">Escreva a espécie de cada pet e toque em Salvar</FieldError> : null}
            </label>
            <div className="ep-other-species-editor__quantity">
              <span>Quantidade</span>
              <div>
                <button
                  type="button"
                  onClick={() => setOtherSpeciesQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Diminuir quantidade"
                ><Minus size={14} /></button>
                <b>{otherSpeciesQuantity}</b>
                <button
                  type="button"
                  onClick={() => setOtherSpeciesQuantity((current) => Math.min(totalOtherPets - identifiedOtherPets + (editingOtherSpecies ? (otherSpecies.find((species) => species.name === editingOtherSpecies)?.count ?? 0) : 0), current + 1))}
                  aria-label="Aumentar quantidade"
                ><Plus size={14} /></button>
              </div>
            </div>
            <button
              type="button"
              className="ep-other-species-editor__save"
              onClick={saveOtherSpecies}
              disabled={!otherSpeciesDraft.trim()}
            >
              <Check size={14} aria-hidden="true" /> Salvar
            </button>
            {editingOtherSpecies ? (
              <button
                type="button"
                className="ep-other-species-editor__remove"
                onClick={removeOtherSpecies}
              >
                Remover
              </button>
            ) : null}
          </div>
          <FlowActions
            back={() => setIsChoosingOtherSpecies(false)}
            next={() => {
              createPetsFromKinds();
              setIsChoosingOtherSpecies(false);
              go(routeFirst ? 3 : 2);
            }}
            nextLabel="Continuar"
            disabled={identifiedOtherPets !== totalOtherPets}
            onInvalid={flagErrors}
          />
        </div>
      )}

      {step === 2 && (
        <div className="ep-flow-card">
          <h2 className="ep-flow-title">
            {direction === "import" ? <>De onde <em>vocês vêm?</em></> : <>Para onde <em>vocês vão?</em></>}
          </h2>
          <p className="ep-flow-intro">
            A rota e o prazo já ajudam a abrir a conversa certa
          </p>
          {route.origin && route.destination && !hasValidInternationalRoute() ? (
            <p className="ep-flow-international-notice" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <span>{text.notice}</span>
            </p>
          ) : null}
          <RoutePreview {...route} petCount={selectedPetCount} />
          <div className="ep-flow-fields ep-flow-fields--stack">
            <div className="ep-route-inline ep-route-inline--airport">
              {/* Com o sentido escolhido, o Brasil já está no lugar certo: a pessoa só informa o outro país. */}
              {direction !== "export" ? (
                <CityAirportField
                  label="Origem"
                  title={direction === "import" ? "De qual país?" : undefined}
                  error={originError}
                  value={route.origin}
                  onChange={(value, code) =>
                    setRouteCountry("origin", value, code)
                  }
                  counterpartCode={route.destinationCode}
                  foreignOnly={direction !== ""}
                />
              ) : null}
              {direction !== "import" ? (
                <CityAirportField
                  label="Destino"
                  title={direction === "export" ? "Para qual país?" : undefined}
                  error={destinationError}
                  value={route.destination}
                  onChange={(value, code) =>
                    setRouteCountry("destination", value, code)
                  }
                  counterpartCode={route.originCode}
                  foreignOnly={direction !== ""}
                />
              ) : null}
              {!direction && route.origin && route.destination ? (
                <button
                  type="button"
                  className="ep-route-inline__swap"
                  onClick={swapRoute}
                  aria-label="Inverter origem e destino"
                  title="Inverter origem e destino"
                >
                  <ArrowLeftRight size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <div className="ep-travel-timing">
              <div className="ep-field">
                <span id="period-question" tabIndex={-1} data-error-anchor={periodError ? "" : undefined}>
                  Quando pretende viajar? <RequiredMark />
                </span>
                {periodError ? <FieldError id="period-error">{periodError}</FieldError> : null}
                {hasSpecificDate ? (
                  <CompactWheelDatePicker
                    value={route.period}
                    onChange={(value) => setRouteField("period", value)}
                  />
                ) : (
                  <TravelPeriodSelect
                    value={route.period}
                    onChange={(value) => setRouteField("period", value)}
                  />
                )}
              </div>
              <button
                type="button"
                className="ep-specific-date"
                onClick={() => {
                  setHasSpecificDate((current) => !current);
                  setRouteField("period", "");
                }}
              >
                {!hasSpecificDate ? (
                  <CalendarDays size={15} aria-hidden="true" />
                ) : null}
                {hasSpecificDate
                  ? "Prefiro informar só o período"
                  : "Já tenho uma data definida"}
              </button>
            </div>
          </div>
          {route.period === URGENT_PERIOD ? (
            <p ref={urgentNoteRef} className="ep-flow-context-note ep-flow-context-note--risk" role="status">
              <AlertTriangle size={17} aria-hidden="true" />
              <span><b>Prazo curto: vale concluir agora.</b> Algumas exigências levam semanas, e a equipe precisa ver a sua rota logo.</span>
            </p>
          ) : null}
          <FlowActions
            back={routeFirst ? () => go(0) : () => go(1)}
            next={advanceRoute}
            nextLabel="Continuar"
            cookieNote={routeFirst}
            disabled={!hasValidInternationalRoute() || !route.period}
            onInvalid={flagErrors}
          />
        </div>
      )}

      {step === 3 && (
        <div className="ep-flow-card">
          <h2 className="ep-flow-title">Vamos conhecer <em>{pets.length > 1 ? "cada pet" : "seu pet"}</em></h2>
          {pets.length > 1 ? (
            <div className="ep-pet-detail-progress" aria-label={`Pet ${activePetDetail + 1} de ${pets.length}`}>
              <span>Pet {activePetDetail + 1} de {pets.length}</span>
              <i aria-hidden="true"><b style={{ width:`${((activePetDetail + 1) / pets.length) * 100}%` }} /></i>
            </div>
          ) : null}
          <div className="ep-pet-details">
            {pets.map((pet, index) => {
              if (index !== activePetDetail) return null;
              const PetIcon =
                petKinds.find((item) => item.label === pet.kind)?.icon ??
                CircleHelp;
              return (
                <div className="ep-pet-detail" key={index}>
                  <div className="ep-pet-detail__kind">
                    <span>
                      {index === 0 ? "Pet principal" : `Pet ${index + 1}`}
                    </span>
                    <span className="ep-pet-detail__select">
                      <PetIcon size={19} strokeWidth={1.7} />
                      <b>{pet.kind}</b>
                      <input
                        value={pet.name ?? ""}
                        onChange={(event) =>
                          changePet(index, "name", event.target.value)
                        }
                        maxLength={40}
                        placeholder="Nome do pet"
                        aria-label={`Nome do ${index === 0 ? "pet principal" : `pet ${index + 1}`} (opcional)`}
                      />
                    </span>
                  </div>
                  <div className="ep-pet-detail__fields">
                    {/* "Sem raça definida" colado no campo de raça (pedido do Igor, 16/12/2026). */}
                    <div className="ep-pet-detail__breed">
                      <label className={pet.breed === "Sem raça definida" ? "is-undefined" : ""}>
                        <span>
                          Raça ou espécie <RequiredMark />
                        </span>
                        <input
                          value={pet.breed}
                          onChange={(event) =>
                            changePet(index, "breed", event.target.value)
                          }
                          maxLength={60}
                          placeholder={breedPlaceholder[pet.kind] ?? "Ex.: Calopsita, Coelho"}
                          disabled={pet.breed === "Sem raça definida"}
                          required
                          aria-invalid={breedError ? true : undefined}
                          aria-describedby={breedError ? `pet-breed-error-${index}` : undefined}
                        />
                        {breedError ? <FieldError id={`pet-breed-error-${index}`}>{breedError}</FieldError> : null}
                      </label>
                    <label className="ep-pet-detail__undefined">
                      <input
                        type="checkbox"
                        checked={pet.breed === "Sem raça definida"}
                        onChange={(event) =>
                          changePet(
                            index,
                            "breed",
                            event.target.checked ? "Sem raça definida" : "",
                          )
                        }
                      />
                      <span>Sem raça definida</span>
                    </label>
                    </div>
                    <label>
                      <span>
                        Peso aproximado (kg) <RequiredMark />
                      </span>
                      <span className="ep-weight-input">
                        <input
                          inputMode="decimal"
                          value={pet.weight}
                          onChange={(event) =>
                            changePet(index, "weight", formatWeight(event.target.value))
                          }
                          maxLength={6}
                          placeholder="Ex.: 4,5"
                          aria-describedby={weightError ? `pet-weight-error-${index}` : `pet-weight-hint-${index}`}
                          aria-invalid={weightError ? true : undefined}
                          required
                        />
                        <i aria-hidden="true">kg</i>
                      </span>
                      {/* Com erro, a mensagem toma o lugar da dica: mesma altura, sem rolagem. */}
                      {weightError
                        ? <FieldError id={`pet-weight-error-${index}`}>{weightError}</FieldError>
                        : <small id={`pet-weight-hint-${index}`}>Use quilogramas, com vírgula se necessário.</small>}
                    </label>
                  </div>
                  {/* Abaixo dos campos, para não deslocar o peso enquanto a pessoa digita a raça. */}
                  {isBrachycephalic(pet.breed) ? (
                    <p className="ep-flow-context-note" role="status">
                      Raças de focinho curto têm regras próprias em várias companhias aéreas. A equipe confere isso na sua rota.
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          <FlowActions
            back={() => {
              if (activePetDetail > 0) {
                setActivePetDetail((current) => current - 1);
                return;
              }
              go(routeFirst ? 1 : 2);
            }}
            next={() => {
              if (activePetDetail < pets.length - 1) {
                setActivePetDetail((current) => current + 1);
                return;
              }
              go(4);
            }}
            nextLabel={activePetDetail < pets.length - 1 ? "Próximo pet" : "Continuar"}
            disabled={!pets[activePetDetail]?.breed || !pets[activePetDetail]?.weight}
            onInvalid={flagErrors}
          />
        </div>
      )}

      {step === 4 && (
        <div className="ep-flow-card">
          <h2 className="ep-flow-title">Com quem a equipe <em>fala no WhatsApp?</em></h2>
          <div className="ep-flow-summary">
            <span className="ep-flow-summary__icon">
              <Plane size={21} aria-hidden="true" />
            </span>
            <span className="ep-flow-summary__content">
              <small>Sua rota</small>
              <b className="ep-flow-summary__route">
                <CountryFlag code={route.originCode} name={route.origin} />
                {route.origin} <i><ArrowRight size={14} aria-hidden="true" /><span className="sr-only">para</span></i>
                <CountryFlag
                  code={route.destinationCode}
                  name={route.destination}
                />
                {route.destination}
              </b>
              <em>
                {pets.length} {pets.length === 1 ? "pet" : "pets"} ·{" "}
                {route.period}
              </em>
            </span>
          </div>
          <div className="ep-flow-fields ep-flow-fields--stack">
            <label className="ep-field">
              <span>
                Seu nome <RequiredMark />
              </span>
              <span className="ep-contact-input">
                <UserRound size={16} aria-hidden="true" />
                <input
                  value={contact.name}
                  onChange={(event) =>
                    setContact((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  maxLength={80}
                  placeholder="Como te chamamos?"
                  autoComplete="name"
                  required
                  aria-invalid={nameError ? true : undefined}
                  aria-describedby={nameError ? "contact-name-error" : undefined}
                />
              </span>
              {nameError ? <FieldError id="contact-name-error">{nameError}</FieldError> : null}
            </label>
            <div className="ep-field">
              <span>
                WhatsApp com DDI <RequiredMark />
              </span>
              <span
                className="ep-contact-input ep-contact-input--phone"
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget as Node | null,
                    )
                  )
                    setPhoneCountryOpen(false);
                }}
              >
                <button
                  className="ep-phone-country-trigger"
                  type="button"
                  aria-label={`País do WhatsApp: ${phoneCountry.name}`}
                  aria-haspopup="listbox"
                  aria-expanded={phoneCountryOpen}
                  onClick={() => setPhoneCountryOpen((current) => !current)}
                >
                  <CountryFlag
                    code={phoneCountry.code}
                    name={phoneCountry.name}
                    width={24}
                    height={24}
                  />
                  <small>{phoneCountry.dial}</small>
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
                {phoneCountryOpen ? (
                  <span
                    className="ep-phone-country-options"
                    role="listbox"
                    aria-label="Selecione o país do WhatsApp"
                  >
                    {phoneCountries.map((country) => (
                      <button
                        type="button"
                        role="option"
                        aria-selected={country.code === phoneCountry.code}
                        className={
                          country.code === phoneCountry.code
                            ? "is-selected"
                            : ""
                        }
                        key={country.code}
                        onClick={() => {
                          setPhoneCountry(country);
                          setPhoneCountryOpen(false);
                        }}
                      >
                        <CountryFlag
                          code={country.code}
                          name={country.name}
                          width={24}
                          height={24}
                        />
                        <span>
                          <b>{country.name}</b>
                          <small>{country.dial}</small>
                        </span>
                        {country.code === phoneCountry.code ? (
                          <Check size={14} aria-hidden="true" />
                        ) : null}
                      </button>
                    ))}
                  </span>
                ) : null}
                <input
                  aria-label="Número do WhatsApp"
                  autoComplete="tel-national"
                  inputMode="tel"
                  maxLength={20}
                  value={formatPhoneNumber(contact.phone, phoneCountry.code)}
                  onChange={(event) =>
                    setContact((current) => ({
                      ...current,
                      phone: normalizePhoneNumber(event.target.value, phoneCountry.code),
                    }))
                  }
                  placeholder="DDD + número"
                  required
                  aria-invalid={phoneError ? true : undefined}
                  aria-describedby={phoneError ? "contact-phone-error" : undefined}
                />
              </span>
              {/* Com erro, a mensagem toma o lugar da dica do DDI. */}
              {phoneError ? (
                <FieldError id="contact-phone-error">{phoneError}</FieldError>
              ) : (
                <small className="ep-phone-hint">
                  Preenchido pelo país de origem. Você pode alterar o país.
                </small>
              )}
            </div>
            <input
              className="ep-lead-trap"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
            <p className="ep-lead-consent">
              <LeadConsentText />
            </p>
          </div>
          <FlowActions
            back={() => go(3)}
            next={complete}
            nextLabel="Enviar para a equipe"
            submit
            cookieNote
            busy={submitting}
            busyLabel="Enviando para a equipe…"
            disabled={!contact.name.trim() || !phoneIsComplete}
            onInvalid={flagErrors}
          />
        </div>
      )}

    </section>
  );
}

function RoutePreview({
  origin,
  destination,
  period,
  originCode,
  destinationCode,
  petCount,
  onRestart,
}: RouteData & { petCount: number; onRestart?: () => void }) {
  const petLabel = petCount
    ? `${petCount} ${petCount === 1 ? "pet" : "pets"}`
    : "";
  const hasRouteMeta = Boolean(petLabel || period);
  return (
    <div className="ep-flow-route-preview" aria-live="polite">
      <span className="ep-flow-route-preview__icon">
        <Plane size={18} aria-hidden="true" />
      </span>
      <span className="ep-flow-route-preview__content">
        <small>
          Sua rota
          {onRestart ? (
            <button type="button" className="ep-flow-route-preview__restart" onClick={onRestart}>Recomeçar</button>
          ) : null}
        </small>
        <span className="ep-flow-route-preview__main">
          <b>
            <span title={origin}>
              <CountryFlag code={originCode} name={origin} />
              {origin || "Origem"}
            </span>
            <i><ArrowRight size={14} aria-hidden="true" /><span className="sr-only">para</span></i>
            <span title={destination}>
              <CountryFlag code={destinationCode} name={destination} />
              {destination || "Destino"}
            </span>
          </b>
          {hasRouteMeta ? (
            <span className="ep-flow-route-preview__meta">
              {petLabel ? <em>{petLabel}</em> : null}
              {period ? <em>{period}</em> : null}
            </span>
          ) : null}
        </span>
      </span>
    </div>
  );
}

function TravelPeriodSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const options = travelPeriodOptions;
  return (
    <div
      className="ep-period-pills"
      role="radiogroup"
      aria-label="Quando pretende viajar?"
    >
      {options.map((option) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === option}
          className={value === option ? "is-selected" : ""}
          key={option}
          onClick={() => onChange(option)}
        >
          <i aria-hidden="true">
            {value === option ? <Check size={14} /> : null}
          </i>
          <span>{option}</span>
        </button>
      ))}
    </div>
  );
}

function CityAirportField({
  label,
  title,
  error,
  value,
  onChange,
  counterpartCode,
  foreignOnly = false,
}: {
  label: "Origem" | "Destino";
  /** Texto visível no lugar de "Origem"/"Destino" quando o fluxo já sabe o sentido. */
  title?: string;
  /** Erro do campo, mostrado logo abaixo dele. */
  error?: string;
  value: string;
  onChange: (value: string, code?: string) => void;
  counterpartCode?: string;
  /** Com o sentido escolhido (sair ou vir para o Brasil), este campo é o outro país: o Brasil nunca aparece. */
  foreignOnly?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const { locale, text } = useLocale();
  const suggestions = useCountrySuggestions(value, open, locale).filter((suggestion) => {
    if (foreignOnly) return suggestion.code !== "BR";
    if (!counterpartCode) return true;
    // Se um lado é Brasil, o outro precisa ser internacional; se já há um
    // país estrangeiro, a única contraparte válida é Brasil.
    return counterpartCode === "BR" ? suggestion.code !== "BR" : suggestion.code === "BR";
  });
  const canSuggest = value.trim().length >= 2;
  const chooseSuggestion = (suggestion: (typeof suggestions)[number]) => {
    onChange(suggestion.name, suggestion.code);
    setOpen(false);
  };

  return (
    <label className="ep-airport-field">
      <span>
        {title ?? label} <RequiredMark />
      </span>
      <span className="ep-airport-field__input">
        <MapPin size={15} aria-hidden="true" />
        <input
          value={value}
          maxLength={70}
          onChange={(event) => {
            onChange(event.target.value, undefined);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          placeholder={text.cityPlaceholder}
          autoComplete="off"
          aria-label={`${title ?? label}. ${text.cityPlaceholder}`}
          aria-expanded={open && canSuggest && suggestions.length > 0}
          aria-controls={`${label.toLowerCase()}-country-options`}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${label.toLowerCase()}-country-error` : undefined}
        />
      </span>
      {error ? <FieldError id={`${label.toLowerCase()}-country-error`}>{error}</FieldError> : null}
      {open && canSuggest && suggestions.length > 0 ? (
        <span
          className="ep-airport-field__options"
          id={`${label.toLowerCase()}-country-options`}
          role="listbox"
        >
          {suggestions.map((suggestion) => (
            <button
              type="button"
              key={suggestion.code}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => chooseSuggestion(suggestion)}
              role="option"
            >
              <CountryFlag
                code={suggestion.code}
                name={suggestion.name}
                width={24}
                height={24}
              />
              <b>{suggestion.name}</b>
              <small>{suggestion.code}</small>
            </button>
          ))}
        </span>
      ) : null}
    </label>
  );
}

function RequiredMark() {
  return (
    <span className="ep-required-mark" aria-hidden="true">
      *
    </span>
  );
}

const dateToIso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const isoToDate = (value: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : undefined;
};

type DateWheelOption = {
  value: number;
  label: string;
  disabled?: boolean;
};

function CompactDateWheelColumn({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: DateWheelOption[];
  selected: number;
  onSelect: (value: number) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const readyForScroll = useRef(false);
  const scrollFrame = useRef<number | undefined>(undefined);
  const dragStart = useRef<{ y: number; scrollTop: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const index = options.findIndex((option) => option.value === selected);
    if (index < 0 || !scrollerRef.current) return;
    scrollerRef.current.scrollTop = index * 28;
    window.requestAnimationFrame(() => { readyForScroll.current = true; });
  }, [options, selected]);

  const selectFromScroll = (target: HTMLDivElement) => {
    if (!readyForScroll.current) return;
    if (scrollFrame.current !== undefined) window.cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = window.requestAnimationFrame(() => {
      const option = options[Math.round(target.scrollTop / 28)];
      if (option && !option.disabled && option.value !== selected) onSelect(option.value);
    });
  };

  const startMouseDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    dragStart.current = { y: event.clientY, scrollTop: event.currentTarget.scrollTop };
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveMouseDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || event.pointerType !== "mouse") return;
    const distance = event.clientY - dragStart.current.y;
    if (Math.abs(distance) > 2) dragged.current = true;
    event.currentTarget.scrollTop = dragStart.current.scrollTop - distance;
  };
  const finishMouseDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || event.pointerType !== "mouse") return;
    dragStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    selectFromScroll(event.currentTarget);
  };

  return <div className="ep-date-wheel__column">
    <span>{label}</span>
    <div ref={scrollerRef} className="ep-date-wheel__scroller" onScroll={(event) => selectFromScroll(event.currentTarget)} onPointerDown={startMouseDrag} onPointerMove={moveMouseDrag} onPointerUp={finishMouseDrag} onPointerCancel={finishMouseDrag} onClickCapture={(event) => { if (!dragged.current) return; event.preventDefault(); event.stopPropagation(); dragged.current = false; }}>
      <i aria-hidden="true" />
      {options.map((option) => <button type="button" key={option.value} disabled={option.disabled} className={selected === option.value ? "is-selected" : ""} aria-pressed={selected === option.value} onClick={(event) => { if (!event.defaultPrevented) onSelect(option.value); }}>{option.label}</button>)}
      <i aria-hidden="true" />
    </div>
  </div>;
}

function CompactWheelDatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { locale } = useLocale();
  const selectedDate = isoToDate(value);
  const today = new Date();
  const firstAvailableDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const baseDate = selectedDate && selectedDate >= firstAvailableDate ? selectedDate : firstAvailableDate;
  const [cursor, setCursor] = useState(() => new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate()));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const day = cursor.getDate();
  const currentYear = today.getFullYear();
  const commit = (nextYear: number, nextMonth: number, nextDay: number) => {
    const next = new Date(nextYear, nextMonth, Math.min(nextDay, new Date(nextYear, nextMonth + 1, 0).getDate()));
    if (next < firstAvailableDate) return;
    setCursor(next);
    onChange(dateToIso(next));
  };
  const days = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, index) => ({
    value: index + 1,
    label: String(index + 1).padStart(2, "0"),
    disabled: new Date(year, month, index + 1) < firstAvailableDate,
  }));
  const months = Array.from({ length: 12 }, (_, index) => ({
    value: index,
    label: new Intl.DateTimeFormat(locale, { month: "short" }).format(new Date(2026, index, 1)).replace(".", ""),
    disabled: new Date(year, index, 1) < new Date(firstAvailableDate.getFullYear(), firstAvailableDate.getMonth(), 1),
  }));
  const years = Array.from({ length: 6 }, (_, index) => ({ value: currentYear + index, label: String(currentYear + index) }));

  return (
    <div className="ep-date-wheel ep-date-wheel--compact" aria-label="Selecione a data da viagem">
      <div className="ep-date-wheel__compact-heading"><CalendarDays size={15} aria-hidden="true" /><span><b>Selecione a data do embarque</b><small>{selectedDate ? new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(selectedDate) : "Deslize ou toque para ajustar."}</small></span></div>
      <div className="ep-date-wheel__columns">
        <CompactDateWheelColumn label="Dia" options={days} selected={day} onSelect={(nextDay) => commit(year, month, nextDay)} />
        <CompactDateWheelColumn label="Mês" options={months} selected={month} onSelect={(nextMonth) => commit(year, nextMonth, day)} />
        <CompactDateWheelColumn label="Ano" options={years} selected={year} onSelect={(nextYear) => commit(nextYear, month, day)} />
      </div>
    </div>
  );
}

/** Mensagem de erro curta, colada no campo; o campo aponta para ela com aria-describedby. */
function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <small className="ep-field-error" id={id} role="alert">
      <CircleAlert size={13} aria-hidden="true" />
      {children}
    </small>
  );
}

function FlowActions({
  back,
  next,
  nextLabel,
  disabled,
  message,
  busy = false,
  busyLabel,
  cookieNote = false,
  onInvalid,
  submit = false,
}: {
  back?: () => void;
  next: () => void;
  nextLabel: string;
  disabled?: boolean;
  message?: string;
  /** Envio em andamento: o botão diz o que está acontecendo e não aceita outro clique. */
  busy?: boolean;
  busyLabel?: string;
  /** Primeiro e último passo: aviso de cookies junto ao botão (pedido do Igor, 14/12/2026). */
  cookieNote?: boolean;
  /** Erro no próprio campo: a etapa marca os campos e o foco vai para o primeiro errado. */
  onInvalid?: () => void;
  /** Último passo: o botão envia, então leva o ícone de envio no lugar da seta (Igor, 16/12/2026). */
  submit?: boolean;
}) {
  const { path } = useLocale();
  const [showValidation, setShowValidation] = useState(false);
  const [consentPending, setConsentPending] = useState(false);
  useEffect(() => {
    if (cookieNote) setConsentPending(readConsent() === null);
  }, [cookieNote]);
  const actionsRef = useRef<HTMLDivElement>(null);
  // Corrigiu a etapa? O alerta some sem precisar clicar de novo.
  useEffect(() => {
    if (!disabled) setShowValidation(false);
  }, [disabled]);
  // Campo preenchido deixa de ser marcado como inválido.
  useEffect(() => {
    const card = actionsRef.current?.closest(".ep-flow-card");
    if (!card) return;
    const onInput = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.value?.trim()) target.removeAttribute("aria-invalid");
    };
    card.addEventListener("input", onInput);
    return () => card.removeEventListener("input", onInput);
  }, []);
  const pointToFirstGap = () => {
    const card = actionsRef.current?.closest(".ep-flow-card");
    if (!card) return;
    const required = [...card.querySelectorAll<HTMLInputElement>("input[required]")].filter((input) => input.offsetParent !== null && !input.disabled);
    required.forEach((input) => input.setAttribute("aria-invalid", String(!input.value.trim())));
    required.find((input) => !input.value.trim())?.focus();
  };
  const advance = () => {
    if (busy) return;
    if (disabled) {
      if (onInvalid) {
        onInvalid();
        // Depois que a etapa desenha os erros, leva o foco ao primeiro campo (ou pergunta) com problema.
        window.requestAnimationFrame(() => {
          const card = actionsRef.current?.closest(".ep-flow-card");
          card?.querySelector<HTMLElement>('[aria-invalid="true"], [data-error-anchor]')?.focus();
        });
        return;
      }
      setShowValidation(true);
      pointToFirstGap();
      return;
    }
    setShowValidation(false);
    // Seguir com o aviso de cookies na tela, sem ter recusado, é o aceite.
    if (cookieNote && readConsent() === null) saveConsent(ACCEPT_ALL);
    next();
  };
  return (
    <div
      ref={actionsRef}
      className={`ep-flow-actions ${back ? "ep-flow-actions--split" : "ep-flow-actions--single"}`}
    >
      {showValidation ? (
        <small className="ep-flow-validation" role="alert">
          {message ?? "Preencha as informações desta etapa para continuar."}
        </small>
      ) : null}
      {back ? (
        <button
          className="ep-button ep-button--text"
          type="button"
          onClick={back}
        >
          <ArrowLeft size={16} />
          Voltar
        </button>
      ) : null}
      <button
        className="ep-button ep-button--primary"
        type="button"
        aria-disabled={disabled || busy}
        aria-busy={busy}
        onClick={advance}
      >
        {busy ? busyLabel ?? nextLabel : nextLabel}
        {busy ? <Loader2 className="ep-flow-spinner" size={16} aria-hidden="true" /> : submit ? <Send size={16} aria-hidden="true" /> : <ArrowRight size={16} />}
      </button>
      <span className="sr-only" role="status">{busy ? busyLabel : ""}</span>
      {cookieNote && consentPending ? (
        <p className="ep-flow-cookie-note">
          {PRIVACY_POLICY_APPROVED
            // Com a política aprovada, o aviso cobre a política inteira (pedido do Igor, 15/12/2026).
            ? <>Ao seguir, você concorda com a nossa <a href={path("/privacidade")} target="_blank" rel="noopener">Política de privacidade</a>, que explica como tratamos seus dados, e com os cookies que medem nossas campanhas.</>
            : "Ao seguir, você aceita os cookies que medem nossas campanhas."}{" "}
          <button type="button" onClick={() => { saveConsent(ONLY_NECESSARY); setConsentPending(false); }}>Prefiro só os necessários</button>
        </p>
      ) : null}
    </div>
  );
}
