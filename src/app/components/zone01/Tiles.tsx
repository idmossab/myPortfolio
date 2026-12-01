import { useI18n } from "../../i18n";
import { logos } from "./logos";

const MAX_TILES = 5; // more than this: show 4 and a "+N" tile

// One technology: its logo, or just its name when there is no logo for it.
function Tile({ name }: { name: string }) {
  const logo = logos[name];
  if (!logo) {
    return (
      <li className="z-tile is-text" title={name}>
        {name}
      </li>
    );
  }
  return (
    <li className="z-tile" title={name}>
      {"src" in logo ? (
        <img src={logo.src} alt={name} width={26} height={26} draggable={false} />
      ) : (
        <svg role="img" aria-label={name} viewBox="0 0 24 24" width={26} height={26} fill={logo.color}>
          <path d={logo.icon.path} />
        </svg>
      )}
    </li>
  );
}

// The row of technology logos on a card.
export function Tiles({ names }: { names: string[] }) {
  const more = useI18n().t.zone01.moreTech;
  const shown = names.length > MAX_TILES ? names.slice(0, 4) : names;
  const hidden = names.slice(shown.length);
  return (
    <ul className="z-tech">
      {shown.map((name) => (
        <Tile key={name} name={name} />
      ))}
      {hidden.length > 0 && (
        <li className="z-tile is-text" title={hidden.join(", ")} aria-label={`${more}: ${hidden.join(", ")}`}>
          +{hidden.length}
        </li>
      )}
    </ul>
  );
}
