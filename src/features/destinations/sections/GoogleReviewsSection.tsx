import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

/** Autores das avaliações; o texto de cada uma (na mesma ordem) vem de `reviews.quotes` em destination-ui. */
const reviewers = [
  { name: "Aline", avatar: "/avatar-01.webp" },
  { name: "Arthur", avatar: "/avatar-02.webp" },
  { name: "João", avatar: "/avatar-03.webp" },
  { name: "Cinthia", avatar: "/avatar-04.webp" },
  { name: "Kevin", avatar: "/avatar-05.webp" },
  { name: "Marta", avatar: "/avatar-06.webp" },
] as const;

type Review = { name: string; avatar: string; quote: string };

function ReviewCard({ review, hidden = false }: { review: Review; hidden?: boolean }) {
  const { reviews } = useDestinationUi();
  return <article className="ep-us-google-reviews__card" aria-hidden={hidden || undefined}>
    <div className="ep-us-google-reviews__card-head">
      <img src="/logo-google.svg" alt="Google" loading="lazy" decoding="async" />
      <span aria-label={reviews.starsAria}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={12} fill="currentColor" aria-hidden="true" />)}</span>
    </div>
    <p>“{review.quote}”</p>
    <strong><img src={review.avatar} alt="" loading="lazy" decoding="async" /> <span>{review.name}<small>{reviews.source}</small></span></strong>
  </article>;
}

function ReviewTrack({ reviews, reverse = false }: { reviews: readonly Review[]; reverse?: boolean }) {
  // Cada metade precisa ser mais larga que a maior viewport. Assim a faixa invertida
  // nunca revela um espaço vazio antes de reencontrar sua cópia.
  const loopReviews = [...reviews, ...reviews];
  return <div className="ep-us-google-reviews__viewport">
    <div className={`ep-us-google-reviews__track${reverse ? " is-reverse" : ""}`}>
      <div className="ep-us-google-reviews__set">{loopReviews.map((review, index) => <ReviewCard key={`${review.name}-${index}`} review={review} hidden={index >= reviews.length} />)}</div>
      <div className="ep-us-google-reviews__set" aria-hidden="true">{loopReviews.map((review, index) => <ReviewCard key={`${review.name}-${index}`} review={review} />)}</div>
    </div>
  </div>;
}

/** Sem `onStartPlanning`, a seção fica sem botão (página de destino corta CTAs repetidos). */
export function GoogleReviewsSection({ onStartPlanning }: { onStartPlanning?: () => void }) {
  const ui = useDestinationUi();
  const { reviews } = ui;
  const [isPaused, setIsPaused] = useState(false);
  const googleReviews = reviewers.map((reviewer, index) => ({ ...reviewer, quote: reviews.quotes[index] }));
  return <section className="ep-us-google-reviews" aria-labelledby="google-reviews-title">
    <div className="ep-container ep-us-google-reviews__heading">
      <p className="ep-us-kicker ep-us-google-reviews__trust"><span><img src="/logo-google.svg" alt="Google" loading="lazy" decoding="async" /><strong>{ui.ratingValue}</strong> {ui.ratingLabel}</span></p>
      <h2 id="google-reviews-title">{reviews.title}</h2>
      <p>{reviews.intro}</p>
    </div>
    <div className={`ep-us-google-reviews__tracks${isPaused ? " is-paused" : ""}`} role="group" aria-label={reviews.tracksAria}>
      <button type="button" className="ep-ds-icon-button ep-us-google-reviews__toggle" aria-label={isPaused ? reviews.playLabel : reviews.pauseLabel} aria-pressed={isPaused} onClick={() => setIsPaused((value) => !value)}>{isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
      <ReviewTrack reviews={googleReviews.slice(0, 3)} />
      <ReviewTrack reviews={googleReviews.slice(3)} reverse />
    </div>
    {onStartPlanning ? <div className="ep-us-google-reviews__cta"><AnalysisButton onClick={onStartPlanning}>{ui.sectionCtas.reviews}</AnalysisButton></div> : null}
  </section>;
}
