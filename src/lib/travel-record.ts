// Ficha única da viagem (Igor, 22/12/2026): o pop-up da análise e a Maya leem e gravam as mesmas
// respostas, para quem para num e abre o outro continuar de onde parou. Fica só no navegador da
// pessoa, por 7 dias, e é apagada no envio da análise ou no "Começar de novo".
import { resolveCountryCode } from "../hooks/use-country-suggestions";
import { loadTravelRecordData, saveTravelRecordData } from "./maya-memory";

export type RecordPetKind = "Cachorro" | "Gato" | "Roedor" | "Ave" | "Exótico" | "Outro";
export type RecordPet = { kind: RecordPetKind; breed: string; weight: string; name?: string };
export type TravelRecord = {
  v: 1;
  /** Onde a pessoa respondeu por último. */
  source: "modal" | "chat";
  origin: string;
  destination: string;
  originCode?: string;
  destinationCode?: string;
  /** Texto do período ou data no formato AAAA-MM-DD. */
  period: string;
  pets: RecordPet[];
  /** Telefone só com dígitos, sem o código do país. */
  contact: { name: string; phone: string; email: string; phoneCountryCode: string };
};

const UNDEFINED_BREED = "Sem raça definida";

export function loadTravelRecord(): TravelRecord | null {
  const record = loadTravelRecordData<TravelRecord>();
  return record && record.v === 1 && Array.isArray(record.pets) && record.contact ? record : null;
}

/** Grava as respostas novas sem perder o que só o outro lado pergunta (peso, nome do pet, e-mail). */
export function saveTravelRecord(next: TravelRecord) {
  const previous = loadTravelRecord();
  const available = [...(previous?.pets ?? [])];
  const pets = next.pets.map((pet) => {
    const sameBreed = available.findIndex((item) => item.kind === pet.kind && item.breed === pet.breed);
    const index = sameBreed >= 0 ? sameBreed : available.findIndex((item) => item.kind === pet.kind && (!item.breed || !pet.breed));
    const match = index >= 0 ? available.splice(index, 1)[0] : undefined;
    return { ...pet, weight: pet.weight || match?.weight || "", name: pet.name || match?.name };
  });
  const contact = next.source === "modal"
    ? { ...next.contact, email: next.contact.email || previous?.contact.email || "" }
    : next.contact;
  saveTravelRecordData({ ...next, pets, contact });
}

export const isBreedUndefined = (breed: string) => /^(srd|sem ra[cç]a definida)/i.test(breed.trim());
export const normalizeBreed = (breed: string) => (isBreedUndefined(breed) ? UNDEFINED_BREED : breed.trim());

export const countryCodeOf = (name?: string) => (name?.trim() ? resolveCountryCode(name, "pt-BR") : undefined);

/** Nome do país em português: a Maya só conversa em português. */
export function countryNamePt(code?: string, fallback = ""): string {
  if (!code) return fallback;
  try {
    return new Intl.DisplayNames(["pt-BR"], { type: "region" }).of(code) ?? fallback;
  } catch {
    return fallback;
  }
}

const petLabels: Record<RecordPetKind, [string, string]> = {
  Cachorro: ["cachorro", "cachorros"],
  Gato: ["gato", "gatos"],
  Roedor: ["roedor", "roedores"],
  Ave: ["ave", "aves"],
  "Exótico": ["pet exótico", "pets exóticos"],
  Outro: ["outro pet", "outros pets"],
};

/** Resumo para a pessoa conferir. Nome e telefone nunca entram: o aparelho pode ser compartilhado. */
export function summarizeRecord(record: TravelRecord): string[] {
  const lines: string[] = [];
  const origin = countryNamePt(record.originCode, record.origin);
  const destination = countryNamePt(record.destinationCode, record.destination);
  if (origin && destination) lines.push(`${origin} para ${destination}`);
  else if (origin) lines.push(`Saindo de: ${origin}`);
  else if (destination) lines.push(`Indo para: ${destination}`);

  const counts = new Map<RecordPetKind, number>();
  record.pets.forEach((pet) => counts.set(pet.kind, (counts.get(pet.kind) ?? 0) + 1));
  if (counts.size) lines.push([...counts].map(([kind, count]) => `${count} ${petLabels[kind][count > 1 ? 1 : 0]}`).join(", "));

  if (record.period) {
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(record.period);
    lines.push(iso ? `Embarque em ${iso[3]}/${iso[2]}/${iso[1]}` : record.period);
  }
  return lines;
}
