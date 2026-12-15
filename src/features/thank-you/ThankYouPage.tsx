import { useEffect, useMemo } from "react";
import { ArrowRight, CheckCheck, ShieldCheck, Star } from "../../design-system/embarpet-icons";
import { trackConversionEvent } from "../../lib/analytics";
import { setPageMetadata } from "../../lib/seo";
import { contentLocale, useLocale } from "../../i18n/locale";
import { DEFAULT_EMBARPET_WHATSAPP, getSmartWhatsAppUrl, openWhatsApp } from "../../lib/whatsapp";
import { HeroVsl } from "../home/HeroVsl";
import { homeContent } from "../home/home-content";
import { partnerCases } from "../home/partners";
import { CaseDragCards } from "../../components/ui/case-drag-cards";
import { WhatsAppIconSvg } from "../../components/ui/whatsapp-chat-flow";

/* Página de agradecimento como LP (pedido do Igor, 15/12/2026): a mesma VSL da home, o que a
   pessoa enviou, muita autoridade e a promessa clara de que a equipe chama no WhatsApp. */

type ThankYouContext = { destination: string; origin: string; animal: string; breed: string; weight: string; period: string; modality: string; source: string; registrationFailed: boolean; registrationPending: boolean };

function contextFromLocation(): ThankYouContext {
  if (typeof window === "undefined") return { destination: "seu destino", origin: "", animal: "seu pet", breed: "", weight: "", period: "", modality: "", source: "direct", registrationFailed: false, registrationPending: false };
  const query = new URLSearchParams(window.location.search);
  return { destination: query.get("destino") || "seu destino", origin: query.get("origem") || "", animal: query.get("animal") || "pet", breed: query.get("raca") || "", weight: query.get("peso") || "", period: query.get("prazo") || "", modality: query.get("modalidade") || "", source: query.get("source") || "direct", registrationFailed: query.get("registro") === "falhou", registrationPending: query.get("registro") === "pendente" };
}
/** Primeiro nome e pet guardados pela análise só nesta aba (nunca na URL). */
function personalFromSession(): { name: string; pet: string } {
  try {
    const raw = typeof window === "undefined" ? null : window.sessionStorage.getItem("ep_obrigado");
    const data = raw ? JSON.parse(raw) : {};
    const clean = (value: unknown) => (typeof value === "string" ? value.trim().slice(0, 40) : "");
    return { name: clean(data.name), pet: clean(data.pet).split(",")[0]?.trim() ?? "" };
  } catch { return { name: "", pet: "" }; }
}
function cleanDestination(value: string) { return value.split("·")[0].trim() || "seu destino"; }
const withKg = (weight: string) => (/kg/i.test(weight) ? weight : `${weight} kg`);
function toWhatsappMessage(context: ThankYouContext) {
  const route = context.origin ? `${context.origin} para ${cleanDestination(context.destination)}` : cleanDestination(context.destination);
  const details = [`Rota: ${route}.`, `Animal: ${context.animal}.`, context.breed ? `Raça: ${context.breed}.` : "", context.weight ? `Peso: ${withKg(context.weight)}.` : "", context.modality ? `Modalidade de interesse: ${context.modality}.` : "", context.period ? `Data prevista: ${context.period}.` : ""].filter(Boolean).join(" ");
  return `Olá, Embarpet! Acabei de preencher o diagnóstico no site. ${details} Quero continuar o atendimento com a equipe.`;
}

/** Como a primeira mensagem chega no WhatsApp: tira a dúvida de "e agora?" antes dela aparecer. */
function IncomingMessage({ context, destination, name, petName }: { context: ThankYouContext; destination: string; name: string; petName: string }) {
  const pet = petName ? <>de <b>{petName}</b></> : context.animal && context.animal !== "pet" ? `do seu ${context.animal.toLowerCase()}` : "do seu pet";
  return <figure className="ep-thank-you-incoming" aria-label="Como a mensagem da Maya chega no seu WhatsApp">
    <figcaption><span className="ep-thank-you-incoming__avatar"><img src="/embarpet-maya.webp" alt="" /></span><span><b>Maya, da Embarpet</b><small>vai te chamar em até 2 horas</small></span><WhatsAppIconSvg size={22} /></figcaption>
    <p>Oi{name ? `, ${name}` : ""}! Aqui é a Maya, da <b>Embarpet</b>. Passando pra avisar que recebi a análise da viagem {pet}{context.origin ? <>, de <b>{context.origin} para {destination}</b></> : <> para <b>{destination}</b></>}.<span className="ep-thank-you-incoming__time">agora <CheckCheck size={14} aria-hidden="true" /></span></p>
  </figure>;
}

/** Resumo do que a pessoa enviou. Sem nome nem telefone: só dados da viagem. */
function ThankYouRecap({ context, destination }: { context: ThankYouContext; destination: string }) {
  const pet = [context.animal, context.breed, context.weight ? withKg(context.weight) : ""].filter(Boolean).join(" · ");
  const rows = [
    ["Rota", context.origin ? `${context.origin} para ${destination}` : destination],
    ["Pet", pet],
    ["Quando", context.period],
  ].filter(([, value]) => value);
  return <section className="ep-thank-you-recap" aria-labelledby="ep-thank-you-recap-title">
    <h2 id="ep-thank-you-recap-title">O que você enviou</h2>
    <dl>{rows.map(([label, value]) => <div key={label} className="ep-thank-you-recap__row"><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>;
}

function NextSteps({ failed }: { failed: boolean }) {
  const steps = [
    [failed ? "Você manda a mensagem" : "A especialista te chama", failed ? "Pelo botão acima, com a rota e os dados do seu pet. A equipe lê e segue por lá." : "No WhatsApp, em até 2 horas no horário comercial, já com a leitura da sua rota."],
    ["Você recebe a proposta", "Com escopo, cronograma e o que o país de destino exige para o seu pet."],
    ["A gente cuida do resto", "Documentos, preparação, reserva, embarque e acompanhamento até a chegada."],
  ];
  return <section className="ep-thank-you-steps" aria-labelledby="ep-thank-you-steps-title">
    <h2 id="ep-thank-you-steps-title">O que acontece agora</h2>
    <ol>{steps.map(([title, copy], index) => <li key={title}><span aria-hidden="true">{index + 1}</span><b>{title}</b><p>{copy}</p></li>)}</ol>
  </section>;
}

export default function ThankYouPage() {
  const { text, path, locale } = useLocale();
  const context = useMemo(contextFromLocation, []);
  const personal = useMemo(personalFromSession, []);
  const destination = cleanDestination(context.destination);
  const whatsappMessage = useMemo(() => toWhatsappMessage(context), [context]);
  const whatsappUrl = useMemo(() => getSmartWhatsAppUrl(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage), [whatsappMessage]);
  const home = homeContent[contentLocale(locale)];
  const confirmed = !context.registrationFailed && !context.registrationPending;
  useEffect(() => {
    const restoreMetadata = setPageMetadata({ title: `${context.registrationFailed ? "Falta um passo" : text.thankYouKicker} | Embarpet`, description: text.thankYouCopy, canonicalPath: path("/obrigado"), robots: "noindex, nofollow" });
    trackConversionEvent("thank_you_view", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    return restoreMetadata;
  }, [context.animal, context.period, context.source, context.registrationFailed, destination, path, text.thankYouCopy, text.thankYouKicker]);
  const continueToWhatsApp = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackConversionEvent("whatsapp_click_after_form", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    trackConversionEvent("lead_continued_whatsapp", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    openWhatsApp(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage);
  };
  const whatsappButton = <a className={`ep-thank-you-whatsapp${confirmed ? " ep-thank-you-whatsapp--quiet" : ""}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={continueToWhatsApp}><WhatsAppIconSvg size={confirmed ? 20 : 24} color={confirmed ? "#1a9e4b" : "#063e22"} /><span>{context.registrationFailed ? "Continuar pelo WhatsApp" : confirmed ? "Quer adiantar? Abra a conversa agora" : text.whatsapp}</span><ArrowRight size={17} aria-hidden="true" /></a>;

  return <main className="ep-thank-you-page">
    <header className="ep-thank-you-page__header"><a href={path("/")} aria-label={text.backHome}><img src="/logo-embarpet-light.png" alt="Embarpet" /></a></header>

    <section className="ep-thank-you-hero">
      <div className="ep-thank-you-hero__copy">
        {context.registrationFailed
          ? <h1>{personal.name ? `${personal.name}, falta` : "Falta"} um passo: envie pelo WhatsApp a viagem para <em>{destination}</em></h1>
          : personal.name
            ? <h1>{personal.name}, recebemos a viagem {personal.pet ? `de ${personal.pet}` : "do seu pet"} para <em>{destination}</em></h1>
            : <h1>{text.thankYouTitle} <em>{destination}</em></h1>}
        {context.registrationFailed
          // Falhou: o WhatsApp deixa de ser opcional, é o caminho garantido.
          ? <p role="alert">Não conseguimos registrar seus dados. Abra o WhatsApp abaixo: a mensagem já vai com a rota e os dados do seu pet, e a equipe segue por lá.</p>
          : context.registrationPending
            // Pendente: o envio só demorou. Sem tom de falha.
            ? <p role="status">Estamos confirmando o seu envio. Se quiser, adiante pelo WhatsApp: a mensagem já vai com a rota e os dados do seu pet.</p>
            : <p>Uma especialista da Embarpet vai te chamar no <b>WhatsApp em até 2 horas</b>, no horário comercial. Fique de olho no celular.</p>}
        {confirmed ? <IncomingMessage context={context} destination={destination} name={personal.name} petName={personal.pet} /> : null}
        {whatsappButton}
        <p className="ep-thank-you-hero__security"><ShieldCheck size={15} aria-hidden="true" />{text.whatsappOfficial}</p>
      </div>
      <aside className="ep-thank-you-hero__vsl" aria-label="Enquanto isso, conheça a Embarpet">
        <HeroVsl copy={{ label: home.hero.videoLabel, listen: home.hero.vslListen, play: home.hero.playVideo, pause: home.hero.pauseVideo }} />
        <p>Enquanto isso, conheça quem vai cuidar da viagem do seu pet</p>
      </aside>
    </section>

    <section className="ep-thank-you-proof" aria-label="Provas de autoridade da Embarpet"><div><img src="/embarpet-avatar-dog.webp" alt="" /><img src="/embarpet-avatar-cat.webp" alt="" /><img src="/embarpet-avatar-hamster.webp" alt="" /><strong>+2.000<small>embarques realizados</small></strong></div><div><img src="/logo-ipata.svg" alt="IPATA" /><img src="/logo-iata.svg" alt="IATA" /><strong>Membro<small>IATA e IPATA</small></strong></div><div><img src="/logo-google.svg" alt="Google" /><strong>4,9 <span aria-label="nota 4,9 de 5"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></span><small>avaliação no Google</small></strong></div></section>

    <section className="ep-thank-you-journey">
      <ThankYouRecap context={context} destination={destination} />
      <NextSteps failed={context.registrationFailed} />
    </section>

    <section className="ep-home-cases ep-thank-you-cases"><CaseDragCards cases={[
      { id:"leandro-hassum", title:"Leandro Hassum", subtitle:home.cases["leandro-hassum"].subtitle, instagramHandle:"@leandrohassum", instagramUrl:"https://www.instagram.com/leandrohassum/", imageSrc:"/case-leandro-hassum.webp", imageAlt:home.cases["leandro-hassum"].imageAlt },
      { id:"kiliquinha", title:"Kiliquinha", subtitle:home.cases["kiliquinha"].subtitle, instagramHandle:"@kiliquinha", instagramUrl:"https://www.instagram.com/kiliquinha/", imageSrc:"/embarpet-service-management.webp", videoSrc:"/case-kiliquinha-preview-5s.mp4", previewWebmSrc:"/case-kiliquinha-preview-5s.webm", fullVideoSrc:"/case-kiliquinha-540.mp4", imageAlt:home.cases["kiliquinha"].imageAlt },
      { id:"talles-magno", title:"Talles Magno", subtitle:home.cases["talles-magno"].subtitle, instagramHandle:"@talles_magno", instagramUrl:"https://www.instagram.com/talles_magno/", imageSrc:"/case-talles-magno.jpg", imageAlt:home.cases["talles-magno"].imageAlt },
      { id:"renato-paiva", title:"Renato Paiva", subtitle:home.cases["renato-paiva"].subtitle, instagramHandle:"@renatopaiva009", instagramUrl:"https://www.instagram.com/renatopaiva009/", imageSrc:"/case-renato-paiva.jpeg", imageAlt:home.cases["renato-paiva"].imageAlt },
      ...partnerCases(contentLocale(locale)),
    ]} showProof={false} /></section>

    <footer className="ep-thank-you-footer"><p>Embarpet, do Grupo Embarcompany. Transporte internacional de pets desde a análise da rota até a chegada.</p><a href={path("/")}>Voltar ao site</a></footer>
  </main>;
}
