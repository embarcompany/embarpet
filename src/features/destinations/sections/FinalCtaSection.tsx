import { PreFooterCta } from "../../../components/ui/pre-footer-cta";

export function FinalCtaSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  return <PreFooterCta onStart={onStartPlanning} />;
}
