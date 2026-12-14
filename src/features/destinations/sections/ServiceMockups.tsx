import { Check, Clock3, PawPrint, Plane } from "../../../design-system/embarpet-icons";
import { contentLocale, useLocale, type ContentLocale } from "../../../i18n/locale";
import { countryFlagSvg } from "../../../lib/country-flag";
import type { DestinationLandingContent } from "../destination-content";

type ServiceIcon = DestinationLandingContent["services"][number]["icon"];

/**
 * Telas ilustrativas dos serviços: mostram o serviço "funcionando" no lugar do ícone em quadradinho.
 * São decorativas (aria-hidden); o título e o texto do card continuam sendo o conteúdo real.
 * Nada aqui promete prazo, preço ou aprovação: os estados são de exemplo.
 */
const mockupCopy: Record<ContentLocale, {
  boarding: string; pet: string; petName: string; status: string; inReview: string;
  documents: string; microchip: string; rabies: string; vetCertificate: string; cvi: string;
  export: string; vetVisit: string; cviIssue: string; boardingStep: string;
  returnTrip: string; returnDocs: string; returnArrival: string;
  protocol: string; exam: string; report: string; waiting: string; progress: string;
  crate: string; height: string; width: string; length: string; iata: string;
}> = {
  "pt-BR": {
    boarding: "Embarque", pet: "Pet", petName: "Thor · Golden", status: "Status", inReview: "Em análise",
    documents: "Documentos", microchip: "Microchip", rabies: "Vacina antirrábica", vetCertificate: "Atestado veterinário", cvi: "CVI",
    export: "Saída do Brasil", vetVisit: "Consulta veterinária", cviIssue: "Emissão do CVI", boardingStep: "Embarque",
    returnTrip: "Retorno ao Brasil", returnDocs: "Documentos de entrada", returnArrival: "Chegada",
    protocol: "Protocolo veterinário", exam: "Exame clínico", report: "Laudo", waiting: "aguardando", progress: "2 de 3",
    crate: "Caixa de transporte", height: "Altura", width: "Largura", length: "Comprimento", iata: "Padrão IATA",
  },
  en: {
    boarding: "Boarding", pet: "Pet", petName: "Thor · Golden", status: "Status", inReview: "In review",
    documents: "Documents", microchip: "Microchip", rabies: "Rabies vaccine", vetCertificate: "Vet certificate", cvi: "CVI",
    export: "Leaving Brazil", vetVisit: "Vet visit", cviIssue: "CVI issued", boardingStep: "Boarding",
    returnTrip: "Back to Brazil", returnDocs: "Entry documents", returnArrival: "Arrival",
    protocol: "Vet protocol", exam: "Health check", report: "Report", waiting: "pending", progress: "2 of 3",
    crate: "Travel crate", height: "Height", width: "Width", length: "Length", iata: "IATA standard",
  },
  es: {
    boarding: "Embarque", pet: "Mascota", petName: "Thor · Golden", status: "Estado", inReview: "En análisis",
    documents: "Documentos", microchip: "Microchip", rabies: "Vacuna antirrábica", vetCertificate: "Certificado veterinario", cvi: "CVI",
    export: "Salida de Brasil", vetVisit: "Consulta veterinaria", cviIssue: "Emisión del CVI", boardingStep: "Embarque",
    returnTrip: "Regreso a Brasil", returnDocs: "Documentos de entrada", returnArrival: "Llegada",
    protocol: "Protocolo veterinario", exam: "Examen clínico", report: "Informe", waiting: "pendiente", progress: "2 de 3",
    crate: "Caja de transporte", height: "Alto", width: "Ancho", length: "Largo", iata: "Estándar IATA",
  },
  ja: {
    boarding: "搭乗", pet: "ペット", petName: "Thor · Golden", status: "状況", inReview: "確認中",
    documents: "書類", microchip: "マイクロチップ", rabies: "狂犬病ワクチン", vetCertificate: "獣医師の証明書", cvi: "CVI",
    export: "ブラジル出国", vetVisit: "獣医師の診察", cviIssue: "CVI発行", boardingStep: "搭乗",
    returnTrip: "ブラジルへ帰国", returnDocs: "入国書類", returnArrival: "到着",
    protocol: "獣医プロトコル", exam: "健康診断", report: "報告書", waiting: "待機中", progress: "2 / 3",
    crate: "輸送用ケージ", height: "高さ", width: "幅", length: "奥行き", iata: "IATA基準",
  },
};

function Flag({ code }: { code: string }) {
  return <img className="ep-service-mock__flag" src={countryFlagSvg(code)} alt="" loading="lazy" decoding="async" />;
}

function Done({ children }: { children: string }) {
  return <li className="is-done"><span><Check size={11} strokeWidth={3} /></span>{children}</li>;
}

function Pending({ children }: { children: string }) {
  return <li className="is-pending"><span><Clock3 size={11} strokeWidth={2.4} /></span>{children}</li>;
}

/** Caixa de transporte vista de frente: casco em duas metades, alça, porta gradeada, respiros e travas. */
function CrateIllustration() {
  return <svg className="ep-service-mock__crate-art" viewBox="0 0 180 112" fill="none">
    <path d="M72 22c0-9 6-14 18-14s18 5 18 14" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    <rect x="10" y="22" width="160" height="80" rx="16" className="ep-service-mock__crate-shell" stroke="currentColor" strokeWidth="3" />
    <path d="M10 58h160" stroke="currentColor" strokeWidth="2" opacity=".35" />
    <rect x="60" y="34" width="60" height="58" rx="10" className="ep-service-mock__crate-door" stroke="currentColor" strokeWidth="3" />
    <path d="M72 38v50M84 38v50M96 38v50M108 38v50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M60 52h60M60 74h60" stroke="currentColor" strokeWidth="1.5" opacity=".45" />
    <rect x="114" y="58" width="9" height="12" rx="3" className="ep-service-mock__crate-latch" />
    <path d="M24 40h22M24 48h22M24 68h22M24 76h22M134 40h22M134 48h22M134 68h22M134 76h22" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
    <circle cx="20" cy="58" r="3" className="ep-service-mock__crate-latch" /><circle cx="160" cy="58" r="3" className="ep-service-mock__crate-latch" />
    <rect x="22" y="100" width="18" height="6" rx="3" className="ep-service-mock__crate-latch" /><rect x="140" y="100" width="18" height="6" rx="3" className="ep-service-mock__crate-latch" />
  </svg>;
}

export function ServiceMockup({ icon, countryCode }: { icon: ServiceIcon; countryCode: string }) {
  const t = mockupCopy[contentLocale(useLocale().locale)];
  const destination = countryCode.toUpperCase();

  if (icon === "plane") return <div className="ep-service-mock ep-service-mock--pass" aria-hidden="true">
    <div className="ep-service-mock__window">
      <p className="ep-service-mock__label">{t.boarding}</p>
      <div className="ep-service-mock__route"><Flag code="BR" /><b>BR</b><i><Plane size={14} /></i><b>{destination}</b><Flag code={destination} /></div>
      <dl><div><dt>{t.pet}</dt><dd><PawPrint size={12} />{t.petName}</dd></div><div><dt>{t.status}</dt><dd><em>{t.inReview}</em></dd></div></dl>
    </div>
  </div>;

  if (icon === "document") return <div className="ep-service-mock ep-service-mock--stack" aria-hidden="true">
    <div className="ep-service-mock__window ep-service-mock__window--back"><p className="ep-service-mock__label">{t.cvi}</p><span className="ep-service-mock__lines"><i /><i /><i /></span></div>
    <div className="ep-service-mock__window">
      <p className="ep-service-mock__label">{t.documents}</p>
      <ul className="ep-service-mock__checks"><Done>{t.microchip}</Done><Done>{t.rabies}</Done><Done>{t.vetCertificate}</Done><Pending>{t.cvi}</Pending></ul>
    </div>
  </div>;

  if (icon === "takeoff") return <div className="ep-service-mock" aria-hidden="true">
    <div className="ep-service-mock__window">
      <p className="ep-service-mock__label"><Flag code="BR" />{t.export}</p>
      <ol className="ep-service-mock__timeline"><li className="is-done">{t.vetVisit}</li><li className="is-done">{t.cviIssue}</li><li className="is-next">{t.boardingStep}<Flag code={destination} /></li></ol>
    </div>
  </div>;

  if (icon === "landing") return <div className="ep-service-mock" aria-hidden="true">
    <div className="ep-service-mock__window">
      <div className="ep-service-mock__route ep-service-mock__route--return"><Flag code={destination} /><b>{destination}</b><i><Plane size={14} /></i><b>BR</b><Flag code="BR" /></div>
      <p className="ep-service-mock__label">{t.returnTrip}</p>
      <ul className="ep-service-mock__checks"><Done>{t.returnDocs}</Done><Pending>{t.returnArrival}</Pending></ul>
    </div>
  </div>;

  if (icon === "stethoscope") return <div className="ep-service-mock" aria-hidden="true">
    <div className="ep-service-mock__window">
      <p className="ep-service-mock__label">{t.protocol}<small>{t.progress}</small></p>
      <span className="ep-service-mock__bar"><i /></span>
      <ul className="ep-service-mock__checks"><Done>{t.rabies}</Done><Done>{t.exam}</Done><Pending>{`${t.report} · ${t.waiting}`}</Pending></ul>
    </div>
  </div>;

  return <div className="ep-service-mock ep-service-mock--crate" aria-hidden="true">
    <div className="ep-service-mock__window">
      <p className="ep-service-mock__label">{t.crate}<small>{t.iata}</small></p>
      <div className="ep-service-mock__crate">
        <CrateIllustration />
        <ul className="ep-service-mock__sizes"><li>{t.height}</li><li>{t.width}</li><li>{t.length}</li></ul>
      </div>
    </div>
  </div>;
}
