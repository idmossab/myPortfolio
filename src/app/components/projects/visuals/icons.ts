import {
  Banknote,
  Clapperboard,
  Copy,
  Eye,
  GraduationCap,
  Languages,
  Layers,
  Megaphone,
  Puzzle,
  Share2,
  ShoppingBag,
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
  bag: ShoppingBag,
  levels: GraduationCap,
  offline: WifiOff,
  languages: Languages,
  store: Store,
  terminal: Terminal,
  layers: Layers,
  copy: Copy,
  views: Eye,
  share: Share2,
  sparkles: Sparkles,
  cash: Banknote,
  megaphone: Megaphone,
} as const;

// Unknown names fall back to the sparkles icon.
export const iconFor = (name: string) => icons[name as keyof typeof icons] ?? Sparkles;
