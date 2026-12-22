import { useEffect, useMemo, useState } from "react";
import { submitLead, type PublicLead } from "../../lead-contract";
import { ArrowRight, CheckCheck, ShieldCheck, Star } from "../../design-system/embarpet-icons";
import { trackConversionEvent } from "../../lib/analytics";
import { setPageMetadata } from "../../lib/seo";
import { contentLocale, useLocale } from "../../i18n/locale";
import { DEFAULT_EMBARPET_WHATSAPP, getSmartWhatsAppUrl, openWhatsApp } from "../../lib/whatsapp";
import { HeroVsl } from "../home/HeroVsl";
import { homeContent } from "../home/home-content";
import { partnerCases } from "../home/partners";
import { CaseDragCards } from "../../components/ui/case-drag-cards";
import { SiteFooter } from "../../components/ui/footer";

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
    // Nome do lead e do pet sempre com letra maiúscula no começo de cada palavra (Igor, 16/12/2026).
    const clean = (value: unknown) =>
      typeof value === "string" ? value.trim().slice(0, 40).replace(/(^|[\s-])(\p{Ll})/gu, (_, gap: string, letter: string) => gap + letter.toLocaleUpperCase("pt-BR")) : "";
    return { name: clean(data.name), pet: clean(data.pet).split(",")[0]?.trim() ?? "" };
  } catch { return { name: "", pet: "" }; }
}
function cleanDestination(value: string) { return value.split("·")[0].trim() || "seu destino"; }
const withKg = (weight: string) => (/kg/i.test(weight) ? weight : `${weight} kg`);
function toWhatsappMessage(context: ThankYouContext, personal: { name: string; pet: string }) {
  const route = context.origin ? `${context.origin} para ${cleanDestination(context.destination)}` : cleanDestination(context.destination);
  const details = [`Rota: ${route}.`, `Animal: ${context.animal}.`, context.breed ? `Raça: ${context.breed}.` : "", context.weight ? `Peso: ${withKg(context.weight)}.` : "", context.modality ? `Modalidade de interesse: ${context.modality}.` : "", context.period ? `Data prevista: ${context.period}.` : ""].filter(Boolean).join(" ");
  // Nome e pet entram na mensagem: se o registro falhou, nada do formulário se perde.
  const who = [personal.name ? `Meu nome é ${personal.name}.` : "", personal.pet ? `Meu pet se chama ${personal.pet}.` : ""].filter(Boolean).join(" ");
  return `Olá, Embarpet! Acabei de preencher a análise no site. ${who ? `${who} ` : ""}${details} Quero continuar o atendimento com a equipe.`;
}

/** Marca do WhatsApp: balão na cor e telefone vazado (o ícone de uma cor só virava um borrão). */
function WhatsAppMark({ size = 20, color = "#25D366", glyph = "#ffffff" }: { size?: number; color?: string; glyph?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path fill={color} d="M12.04 2C6.522 2 2.036 6.486 2.036 12c0 1.96.568 3.788 1.549 5.334L2 22l4.821-1.544c1.488.91 3.228 1.444 5.219 1.444 5.518 0 10.004-4.486 10.004-10S17.558 2 12.04 2z" />
    <path fill={glyph} d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.477-.15-.678.15-.2.301-.778.98-.954 1.18-.175.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.799-1.5-1.786-1.675-2.087-.175-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.175.2-.301.301-.502.101-.2.05-.376-.025-.526-.075-.15-.678-1.634-.929-2.239-.244-.589-.493-.509-.678-.518-.175-.009-.376-.009-.577-.009-.201 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.201 2.124 3.243 5.145 4.549.718.311 1.279.497 1.716.636.721.23 1.377.197 1.896.12.578-.087 1.782-.728 2.033-1.431.251-.703.251-1.305.175-1.431-.075-.126-.276-.201-.577-.351z" />
  </svg>;
}

/** Como a primeira mensagem chega no WhatsApp: tira a dúvida de "e agora?" antes dela aparecer. */
function IncomingMessage({ context, destination, name, petName }: { context: ThankYouContext; destination: string; name: string; petName: string }) {
  const pet = petName ? <>de <b>{petName}</b></> : context.animal && context.animal !== "pet" ? `do seu ${context.animal.toLowerCase()}` : "do seu pet";
  return <figure className="ep-thank-you-incoming" aria-label="Como a mensagem da Maya chega no seu WhatsApp">
    <figcaption><span className="ep-thank-you-incoming__avatar"><img src="/embarpet-maya.webp" alt="" /></span><span><b>Maya, da Embarpet</b><small>vai te chamar no horário comercial</small></span><WhatsAppMark size={24} /></figcaption>
    <p>Oi{name ? `, ${name}` : ""}! Aqui é a Maya, da <b>Embarpet</b>. Passando pra avisar que recebi a análise da viagem {pet}{context.origin ? <>, de <b>{context.origin} para {destination}</b></> : <> para <b>{destination}</b></>}.<span className="ep-thank-you-incoming__time">agora <CheckCheck size={14} aria-hidden="true" /></span></p>
  </figure>;
}

/** Resumo do que a pessoa enviou. Sem nome nem telefone: só dados da viagem. */
function ThankYouRecap({ context, destination }: { context: ThankYouContext; destination: string }) {
  const pet = [context.animal, context.breed, context.weight ? withKg(context.weight) : ""].filter(Boolean).join(" · ");
  // Sentido da viagem, como a pessoa escolheu no começo da análise (sair ou vir para o Brasil).
  const direction = context.origin === "Brasil" ? "Saindo do Brasil" : destination === "Brasil" ? "Vindo para o Brasil" : "";
  const rows = [
    ["Viagem", direction],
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
  const steps: Array<[string, string, boolean]> = failed ? [
    ["Você chama no WhatsApp", "Pelo botão acima. A mensagem já vai com a rota e os dados do seu pet.", false],
    ["A especialista segue por lá", "Com a leitura da sua rota e o que o país de destino exige.", false],
    ["Plano da viagem", "Escopo, cronograma, documentos, embarque e acompanhamento até a chegada.", false],
  ] : [
    ["Recebemos sua análise", "A rota e os dados do seu pet já estão com a equipe.", true],
    ["A especialista chama você", "No WhatsApp, no horário comercial, já com a leitura da sua rota.", false],
    ["Plano da viagem", "Escopo, cronograma, documentos, embarque e acompanhamento até a chegada.", false],
  ];
  return <section className="ep-thank-you-steps" aria-labelledby="ep-thank-you-steps-title">
    <h2 id="ep-thank-you-steps-title">O que acontece agora</h2>
    <ol>{steps.map(([title, copy, done], index) => <li key={title} className={done ? "is-done" : undefined}><span aria-hidden="true">{done ? <CheckCheck size={16} /> : index + 1}</span><b>{title}{done ? <span className="sr-only"> (feito)</span> : null}</b><p>{copy}</p></li>)}</ol>
  </section>;
}

/** Lead guardado só nesta aba quando o envio falha, para uma nova tentativa na /obrigado. */
const RETRY_KEY = "ep_lead_retry";
function takeRetryLead(): PublicLead | null {
  try {
    const raw = window.sessionStorage.getItem(RETRY_KEY);
    window.sessionStorage.removeItem(RETRY_KEY);
    return raw ? JSON.parse(raw) as PublicLead : null;
  } catch { return null; }
}

export default function ThankYouPage() {
  const { text, path, locale } = useLocale();
  const initial = useMemo(contextFromLocation, []);
  const personal = useMemo(personalFromSession, []);
  // Envio falhou: tenta mais uma vez, em segundo plano. Deu certo, a página vira a de sucesso.
  const [retried, setRetried] = useState(false);
  useEffect(() => {
    if (!initial.registrationFailed) return;
    const lead = takeRetryLead();
    if (!lead) return;
    submitLead(lead).then(() => setRetried(true), () => undefined);
  }, [initial.registrationFailed, initial.source]);
  const context = useMemo(() => (retried ? { ...initial, registrationFailed: false, registrationPending: false } : initial), [initial, retried]);
  const destination = cleanDestination(context.destination);
  const whatsappMessage = useMemo(() => toWhatsappMessage(context, personal), [context, personal]);
  const whatsappUrl = useMemo(() => getSmartWhatsAppUrl(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage), [whatsappMessage]);
  const home = homeContent[contentLocale(locale)];
  const failed = context.registrationFailed;
  useEffect(() => {
    const restoreMetadata = setPageMetadata({ title: `${context.registrationFailed ? "Ops, algo falhou" : text.thankYouKicker} | Embarpet`, description: text.thankYouCopy, canonicalPath: path("/obrigado"), robots: "noindex, nofollow" });
    trackConversionEvent("thank_you_view", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    return restoreMetadata;
  }, [context.animal, context.period, context.source, context.registrationFailed, destination, path, text.thankYouCopy, text.thankYouKicker]);
  const continueToWhatsApp = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackConversionEvent("whatsapp_click_after_form", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    trackConversionEvent("lead_continued_whatsapp", { source: context.source, destination, animal: context.animal, has_period: Boolean(context.period) });
    openWhatsApp(DEFAULT_EMBARPET_WHATSAPP, whatsappMessage);
  };
  const whatsappButton = <a className={`ep-thank-you-whatsapp${failed ? "" : " ep-thank-you-whatsapp--quiet"}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={continueToWhatsApp}><WhatsAppMark size={failed ? 26 : 22} color={failed ? "#ffffff" : "#25D366"} glyph={failed ? "#25D366" : "#ffffff"} /><span>{failed ? "Chamar no WhatsApp" : "Adiantar pelo WhatsApp"}</span><ArrowRight size={17} aria-hidden="true" /></a>;

  return <><main className="ep-thank-you-page">
    <header className="ep-thank-you-page__header"><a href={path("/")} aria-label={text.backHome}><img src="/brand/embarpet-logo-horizontal.svg" alt="Embarpet" /></a></header>

    <section className="ep-thank-you-hero">
      <div className="ep-thank-you-hero__copy">
        {failed
          ? <h1>Ops, algo falhou <em>do nosso lado</em></h1>
          : personal.name
            // Nome e pet na cor de destaque, como o destino (Igor, 16/12/2026).
            ? <h1><em>{personal.name}</em>, recebemos a viagem {personal.pet ? <>de <em>{personal.pet}</em></> : "do seu pet"} para <em>{destination}</em></h1>
            : <h1>{text.thankYouTitle} <em>{destination}</em></h1>}
        {failed
          // Erro: honesto e leve, uma ação só. Nunca culpa a pessoa (Igor, 16/12/2026).
          ? <p role="alert">Sua viagem para <b>{destination}</b> pode não ter chegado até a equipe. Chame a gente no WhatsApp: a mensagem já vai com a rota e os dados do seu pet, e a especialista segue por lá.</p>
          // Sucesso e pendente: tranquiliza primeiro. O WhatsApp vira opcional, só para adiantar.
          : <p role={context.registrationPending ? "status" : undefined}>Sua análise já está com a nossa equipe. A especialista chama você no <b>WhatsApp no horário comercial</b>.</p>}
        {failed ? null : <IncomingMessage context={context} destination={destination} name={personal.name} petName={personal.pet} />}
        {/* Depois da triagem o botão do WhatsApp é permitido: no sucesso ele só adianta; no erro é o caminho. */}
        {failed ? null : <p className="ep-thank-you-hero__speedup"><b>Quer adiantar?</b> Mande um oi no WhatsApp e a gente já começa por lá.</p>}
        {whatsappButton}
        <p className="ep-thank-you-hero__security"><ShieldCheck size={15} aria-hidden="true" />{text.whatsappOfficial}</p>
      </div>
      <aside className="ep-thank-you-hero__vsl" aria-label="Enquanto isso, conheça a Embarpet">
        <HeroVsl copy={{ label: home.hero.videoLabel, listen: "A Thami tem um recado para você", play: home.hero.playVideo, pause: home.hero.pauseVideo }} />
        <p>Enquanto isso, conheça quem vai cuidar da viagem do seu pet</p>
      </aside>
    </section>

    <section className="ep-ty-authority" aria-label="Provas de autoridade da Embarpet"><div><span className="ep-ty-authority__visual ep-ty-authority__visual--pets"><img src="/embarpet-avatar-dog.webp" alt="" /><img src="/embarpet-avatar-cat.webp" alt="" /><img src="/embarpet-avatar-hamster.webp" alt="" /></span><strong>+2.000</strong><small>embarques realizados</small></div><div><span className="ep-ty-authority__visual ep-ty-authority__visual--logos"><img src="/logo-iata.svg" alt="IATA" /><img src="/logo-ipata.svg" alt="IPATA" /></span><strong>IATA e IPATA</strong><small>empresa membro</small></div><div><span className="ep-ty-authority__visual"><img className="ep-ty-authority__google" src="/logo-google.svg" alt="Google" /><span className="ep-ty-authority__stars" aria-label="nota 4,9 de 5"><Star size={15} fill="currentColor" aria-hidden="true" /><Star size={15} fill="currentColor" aria-hidden="true" /><Star size={15} fill="currentColor" aria-hidden="true" /><Star size={15} fill="currentColor" aria-hidden="true" /><Star size={15} fill="currentColor" aria-hidden="true" /></span></span><strong>4,9</strong><small>avaliação no Google</small></div></section>

    <section className="ep-thank-you-journey">
      <ThankYouRecap context={context} destination={destination} />
      <NextSteps failed={failed} />
    </section>

    <section className="ep-home-cases ep-thank-you-cases"><CaseDragCards cases={[
      { id:"leandro-hassum", title:"Leandro Hassum", subtitle:home.cases["leandro-hassum"].subtitle, instagramHandle:"@leandrohassum", instagramUrl:"https://www.instagram.com/leandrohassum/", imageSrc:"/case-leandro-hassum.webp", imageAlt:home.cases["leandro-hassum"].imageAlt },
      { id:"kiliquinha", title:"Kiliquinha", subtitle:home.cases["kiliquinha"].subtitle, instagramHandle:"@kiliquinha", instagramUrl:"https://www.instagram.com/kiliquinha/", imageSrc:"/embarpet-service-management.webp", videoSrc:"/case-kiliquinha-preview-5s.mp4", previewWebmSrc:"/case-kiliquinha-preview-5s.webm", fullVideoSrc:"/case-kiliquinha-540.mp4", imageAlt:home.cases["kiliquinha"].imageAlt },
      { id:"talles-magno", title:"Talles Magno", subtitle:home.cases["talles-magno"].subtitle, instagramHandle:"@talles_magno", instagramUrl:"https://www.instagram.com/talles_magno/", imageSrc:"/case-talles-magno.jpg", imageAlt:home.cases["talles-magno"].imageAlt },
      { id:"renato-paiva", title:"Renato Paiva", subtitle:home.cases["renato-paiva"].subtitle, instagramHandle:"@renatopaiva009", instagramUrl:"https://www.instagram.com/renatopaiva009/", imageSrc:"/case-renato-paiva.jpeg", imageAlt:home.cases["renato-paiva"].imageAlt },
      ...partnerCases(contentLocale(locale)),
    ]} showProof={false} /></section>

  </main><SiteFooter /></>;
}
