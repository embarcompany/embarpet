import { ArrowRight } from "lucide-react";
import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";

const ctaCopy: Record<ContentLocale, { lead: string; em: string; copy: string; button: string; imageAlt: string }> = {
  "pt-BR": { lead: "Vamos começar a desenhar a ", em: "viagem do seu pet?", copy: "Conte o destino e os dados do seu pet. Nossa equipe analisa a rota, os documentos e a melhor forma de embarque.", button: "Vamos viajar", imageAlt: "Cachorro ao lado da caixa de transporte, pronto para viajar" },
  en: { lead: "Let’s start planning ", em: "your pet’s trip", copy: "Tell us the destination and a few details about your pet. Our team reviews the route, the paperwork and the best way to fly.", button: "Let’s travel", imageAlt: "Dog next to its travel crate, ready for the trip" },
  es: { lead: "Empecemos a planear ", em: "el viaje de tu mascota", copy: "Cuéntanos el destino y los datos de tu mascota. Nuestro equipo analiza la ruta, los documentos y la mejor forma de viajar.", button: "Vamos a viajar", imageAlt: "Perro junto a su caja de transporte, listo para viajar" },
  ja: { lead: "ペットとの旅を、", em: "一緒に計画しましょう", copy: "渡航先とペットの情報を教えてください。ルート、書類、最適な輸送方法をチームが確認します。", button: "旅の準備を始める", imageAlt: "キャリーの横で出発を待つ犬" },
};

/** CTA único antes do rodapé, igual em todas as páginas: cartão arredondado com texto, botão e a foto recortada do pet. */
/** `tone="luxury"` veste o cartão na submarca PetLuxo; `copy` troca título e texto (o botão continua o mesmo). */
export function PreFooterCta({ onStart, tone, copy }: { onStart: () => void; tone?: "luxury"; copy?: { lead: string; em: string; copy: string } }) {
  const c = { ...ctaCopy[contentLocale(useLocale().locale)], ...copy };
  return (
    <section className={`ep-prefooter-cta${tone === "luxury" ? " ep-prefooter-cta--luxury" : ""}`}>
      <div className="ep-container">
        <div className="ep-prefooter-cta__card">
          <div className="ep-prefooter-cta__content">
            <h2>{c.lead}<em>{c.em}</em></h2>
            <p>{c.copy}</p>
            <button type="button" className="ep-prefooter-cta__button" onClick={onStart}>{c.button}<ArrowRight size={18} aria-hidden="true" /></button>
          </div>
          <div className="ep-prefooter-cta__visual">
            <img src="/embarpet-cta-dog.webp" alt={c.imageAlt} width="800" height="800" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}
