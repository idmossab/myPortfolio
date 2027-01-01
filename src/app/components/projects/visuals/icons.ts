import {
  Clapperboard,
  Copy,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Puzzle,
  Smartphone,
  Sparkles,
  Store,
  Terminal,
  WifiOff,
} from "lucide-react";

// Icon names used in the content files (project tabs and chips) → the icon component.
const icons = {
  smartphone: Smartphone,
  puzzle: Puzzle,
  clapperboard: Clapperboard,
  globe: Globe,
  levels: GraduationCap,
  offline: WifiOff,
  languages: Languages,
  store: Store,
  terminal: Terminal,
  layers: Layers,
  copy: Copy,
} as const;

// Unknown names fall back to the sparkles icon.
export const iconFor = (name: string) => icons[name as keyof typeof icons] ?? Sparkles;
