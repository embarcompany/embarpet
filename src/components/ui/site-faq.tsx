import type { ReactNode } from "react";
import { SectionHeading } from "../../design-system/primitives";
import { FAQItem } from "./system";
import { FaqAnalysisLink } from "./buttons";

export type SiteFaqItem = { question: string; answer: ReactNode };

/* FAQ único do site (pedido do Igor, 16/12/2026): toda página usa o mesmo desenho do FAQ da home.
   Mesmas classes da home (.ep-home-faq / .ds-faq), estilos em home.css, carregado no site todo. */
export function SiteFaq({ id = "faq", eyebrow, title, copy, items, ctaLabel, onCta, withSchema = false, className }: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  items: readonly SiteFaqItem[];
  ctaLabel: string;
  onCta: () => void;
  withSchema?: boolean;
  className?: string;
}) {
  // O schema só vai quando todas as respostas são texto simples.
  const schemaItems = withSchema && items.every((item) => typeof item.answer === "string")
    ? items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer as string } }))
    : null;
  return <section className={`ep-section ep-container ep-home-faq${className ? ` ${className}` : ""}`} id={id}>
    {schemaItems ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: schemaItems }) }} /> : null}
    <div><SectionHeading eyebrow={eyebrow} title={title} copy={copy} /></div>
    <div className="ds-faq">{items.map((item) => <FAQItem key={item.question} question={item.question} action={<FaqAnalysisLink label={ctaLabel} onClick={onCta} />}>{typeof item.answer === "string" ? <p>{item.answer}</p> : item.answer}</FAQItem>)}</div>
  </section>;
}
