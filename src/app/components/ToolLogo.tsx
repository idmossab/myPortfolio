import type { Logo } from "./zone01/logos";

// One logo at a given height; wordmarks (e.g. DistroKid) keep their width. Without a label it is decorative.
export function ToolLogo({ logo, height, color = logo.color, label }: { logo: Logo; height: number; color?: string; label?: string }) {
  if ("src" in logo) return <img src={logo.src} alt={label ?? ""} width={height} height={height} draggable={false} />;
  const viewBox = logo.wordmark ?? "0 0 24 24";
  const [, , w, h] = viewBox.split(" ").map(Number);
  return (
    <svg
      viewBox={viewBox}
      width={(height * w) / h}
      height={height}
      fill={color}
      role={label && "img"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={logo.icon.path} />
    </svg>
  );
}
