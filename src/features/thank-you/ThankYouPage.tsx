import { useEffect, useMemo } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Play, ShieldCheck, Star } from "../../design-system/embarpet-icons";
import { trackConversionEvent } from "../../lib/analytics";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import { DEFAULT_EMBARPET_WHATSAPP, getSmartWhatsAppUrl, openWhatsApp } from "../../lib/whatsapp";

type ThankYouContext = { destination: string; origin: string; animal: string; breed: string; weight: string; period: string; modality: string; source: string; registrationFailed: boolean; registrationPending: boolean };

function contextFromLocation(): ThankYouContext {
  if (typeof window === "undefined") return { destination: "seu destino", origin: "", animal: "seu pet", breed: "", weight: "", period: "", modality: "", source: "direct", registrationFailed: false, registrationPending: false };
  const query = new URLSearchParams(window.location.search);
  return { destination: query.get("destino") || "seu destino", origin: query.get("origem") || "", animal: query.get("animal") || "pet", breed: query.get("raca") || "", weight: query.get("peso") || "", period: query.get("prazo") || "", modality: query.get("modalidade") || "", source: query.get("source") || "direct", registrationFailed: query.get("registro") === "falhou", registrationPending: query.get("registro") === "pendente" };
}
function cleanDestination(value: string) { return value.split("·")[0].trim() || "seu destino"; }
function toWhatsappMessage(context: ThankYouContext) {
  const route = context.origin ? `${context.origin} para ${cleanDestination(context.destination)}` : cleanDestination(context.destination);
  const details = [`Rota: ${route}.`, `Animal: ${context.animal}.`, context.breed ? `Raça: ${context.breed}.` : "", context.weight ? `Peso: ${context.weight} kg.` : "", context.modality ? `Modalidade de interesse: ${context.modality}.` : "", context.period ? `Data prevista: ${context.period}.` : ""].filter(Boolean).join(" ");
  return `Olá, Embarpet! Acabei de preencher o diagnóstico no site. ${details} Quero continuar o atendimento com a equipe.`;
}

/** Resumo do que a pessoa enviou e os próximos marcos. Sem nome nem telefone: só dados da viagem. */
function ThankYouRecap({ context, destination }: { context: ThankYouContext; destination: string }) {
  const pet = [context.animal, context.breed, context.weight ? `${context.weight} kg` : ""].filter(Boolean).join(" · ");
  const rows = [
    ["Rota", context.origin ? `${context.origin} para ${destination}` : destination],
    ["Pet", pet],
    ["Quando", context.period],
  ].filter(([, value]) => value);
  return <section className="ep-thank-you-recap" aria-labelledby="ep-thank-you-recap-title">
    <h2 id="ep-thank-you-recap-title">O que você enviou</h2>
    <dl>{rows.map(([label, value]) => <div key={label} className="ep-thank-you-recap__row"><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <ol>
      <li>{context.registrationFailed ? "Você manda a mensagem e a equipe lê a sua rota." : "A equipe lê a sua rota e chama você no WhatsApp."}</li>
      <li>Vocês recebem a proposta com escopo e cronograma.</li>
      <li>Começa a preparação dos documentos e do embarque.</li>
    </ol>
  </section>;
}

export default function ThankYouPage() {
  const { text, path } = useLocale();
  const context = useMemo(contextFromLocation, []);
  const destination = cleanDestination(context.destination);
  const whatsappMessage = useMemo(() => toWhatsappMessage(context), [context]);
  const whatsappUrl = useMemo(() => getSmartWhatsAppUrl(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage), [whatsappMessage]);
  useEffect(() => {
    const restoreMetadata = setPageMetadata({ title: `${context.registrationFailed ? "Falta um passo" : text.thankYouKicker} | Embarpet`, description: text.thankYouCopy, canonicalPath: path("/obrigado"), robots: "noindex, nofollow" });
    trackConversionEvent("thank_you_view", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    return restoreMetadata;
  }, [context.animal, context.period, context.source, destination, path, text.thankYouCopy, text.whatsapp]);
  const continueToWhatsApp = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackConversionEvent("whatsapp_click_after_form", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    trackConversionEvent("lead_continued_whatsapp", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    openWhatsApp(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage);
  };
  return <main className="ep-thank-you-page">
    <header className="ep-thank-you-page__header"><a href={path("/")} aria-label={text.backHome}><img src="/logo-embarpet-light.png" alt="Embarpet" /></a></header>
    <section className="ep-thank-you-hero"><div className="ep-thank-you-hero__copy">
      {context.registrationFailed
        // Pendente ou falhou: nada de selo de sucesso; o título já diz o passo que falta.
        ? <><span className="ep-thank-you-hero__eyebrow"><MessageCircle size={16} aria-hidden="true" />Falta um passo</span>
          <h1>Envie pelo WhatsApp para a equipe seguir com a viagem para <em>{destination}</em></h1></>
        : <><span className="ep-thank-you-hero__eyebrow"><CheckCircle2 size={16} aria-hidden="true" />{text.thankYouKicker}</span>
          <h1>{text.thankYouTitle} <em>{destination}</em></h1></>}
      {context.registrationFailed
        // Falhou: o WhatsApp deixa de ser opcional, é o caminho garantido.
        ? <p role="alert">Não conseguimos registrar seus dados. Abra o WhatsApp abaixo: a mensagem já vai com a rota e os dados do seu pet, e a equipe segue por lá.</p>
        : context.registrationPending
          // Pendente: o envio só demorou (keepalive segue em segundo plano). Sem tom de falha.
          ? <p role="status">Estamos confirmando o seu envio. Se quiser, adiante pelo WhatsApp: a mensagem já vai com a rota e os dados do seu pet.</p>
          : <p>{text.thankYouCopy}</p>}
      {context.registrationFailed || context.registrationPending ? null : <div className="ep-thank-you-hero__step"><span>{text.thankYouStep}</span><b>{text.thankYouAction}</b></div>}
      <a className="ep-thank-you-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={continueToWhatsApp}><MessageCircle size={22} aria-hidden="true" /><span>{context.registrationFailed ? "Continuar pelo WhatsApp" : text.whatsapp}{context.registrationFailed || context.registrationPending ? null : <small>{text.whatsappHint}</small>}</span><ArrowRight size={19} aria-hidden="true" /></a>
      <p className="ep-thank-you-hero__security"><ShieldCheck size={15} aria-hidden="true" />{text.whatsappOfficial}</p>
      <ThankYouRecap context={context} destination={destination} />
    </div><aside className="ep-thank-you-hero__video" aria-label="Como funciona o transporte internacional de pets"><video poster="/embarpet-pet-luxo-real.jpeg" autoPlay muted loop playsInline preload="metadata"><source src="/embarpet-petluxo-preview-5s.webm" type="video/webm" /><source src="/embarpet-petluxo-preview-5s.mp4" type="video/mp4" /></video><span><Play size={15} fill="currentColor" aria-hidden="true" />Enquanto analisamos: como funciona o transporte internacional de pets</span></aside></section>
    <section className="ep-thank-you-proof" aria-label="Provas de autoridade da Embarpet"><div><img src="/embarpet-avatar-dog.webp" alt="" /><img src="/embarpet-avatar-cat.webp" alt="" /><img src="/embarpet-avatar-hamster.webp" alt="" /><strong>+2.000<small>embarques realizados</small></strong></div><div><img src="/logo-ipata.svg" alt="IPATA" /><img src="/logo-iata.svg" alt="IATA" /><strong>Membro<small>IATA e IPATA</small></strong></div><div><img src="/logo-google.svg" alt="Google" /><strong>4,9 <span aria-label="nota 4,9 de 5"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span><small>avaliação no Google</small></strong></div></section>
  </main>;
}
