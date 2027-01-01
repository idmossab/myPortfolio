import { useI18n } from "../../i18n";
import { CountUp } from "../CountUp";

// The AI content result: a large "2M+" that counts up, and what it counts.
export function ViewsResult() {
  const { t } = useI18n();
  const v = t.ui.visuals;
  return (
    <div className="views-result">
      <p className="views-value" role="img" aria-label={v.statsValue}>
        <CountUp value={2} />
        <span aria-hidden="true">{v.statsUnit}</span>
      </p>
      <p>
        {t.aiContent.views[0]}
        <br />
        {t.aiContent.views[1]}
      </p>
    </div>
  );
}
