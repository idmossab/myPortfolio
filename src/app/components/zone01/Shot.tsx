import { engineeringImage, type Zone01Id, type Zone01Project } from "../../../content/portfolio";
import { useI18n } from "../../i18n";
import { CaseImg } from "../CaseStudy";

// Projects whose screenshot already contains its own frame: it is shown whole, without a browser around it.
const bareIds = new Set<Zone01Id>(["seamstress", "make-your-game", "mini-framework", "lem-in", "0-shell", "java-localserver", "01blog", "social"]);

// The card's picture: the real screenshot in a browser frame (or bare), or the initials until one exists.
export function Shot({ project }: { project: Zone01Project }) {
  const { t } = useI18n();
  const alt = t.caseStudy.alts.card;

  // Seamstress lives with its case-study images in /media/ux/seamstress/.
  if (project.id === "seamstress") {
    return (
      <div className="z-shot is-bare">
        <CaseImg name="cover" alt={alt} />
      </div>
    );
  }

  const src = engineeringImage(project);
  const frame = bareIds.has(project.id) ? "bare" : "browser";
  if (frame === "bare" && src) {
    return (
      <div className="z-shot is-bare">
        <img src={src} alt={t.zone01.cards[project.id].alt ?? ""} width={1672} height={941} loading="lazy" decoding="async" draggable={false} />
      </div>
    );
  }

  return (
    <div className={`z-shot is-${frame}`}>
      <div className="z-window">
        <div className="z-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          {frame === "browser" && <span className="z-url" />}
        </div>
        <div className="z-screen">
          {src ? (
            <img src={src} alt="" width={1280} height={800} loading="lazy" decoding="async" draggable={false} />
          ) : (
            <span className="z-placeholder" aria-hidden="true">
              {project.initials}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
