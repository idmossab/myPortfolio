import {
  siBuffer,
  siClaude,
  siDistrokid,
  siFfmpeg,
  siGoogleads,
  siPython,
  siSuno,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import type { ChannelKind } from "../../../content/portfolio";
import type { Logo } from "../zone01/logos";

const brand = (icon: SimpleIcon): Logo => ({ icon, color: `#${icon.hex}` });

// Tool name → its logo. ChatGPT and CapCut are in neither simple-icons nor devicon, so the bar shows their name.
export const aiLogos: Record<string, Logo> = {
  Suno: brand(siSuno),
  Claude: brand(siClaude),
  "Claude Code": brand(siClaude),
  Python: brand(siPython),
  FFmpeg: brand(siFfmpeg),
  DistroKid: { ...brand(siDistrokid), wordmark: "0 10.4 24 3.2" },
  Buffer: brand(siBuffer),
  YouTube: brand(siYoutube),
  "YouTube Ads": brand(siGoogleads),
};

// Tools of each of the four steps, in the same order as the step texts in the locale files.
export const stepTools: Record<ChannelKind, string[][]> = {
  music: [["Suno"], ["FFmpeg"], ["DistroKid"], ["YouTube", "YouTube Ads"]],
  lessons: [["Claude"], ["Python", "Claude Code"], ["FFmpeg"], ["Buffer"]],
};

export const barTools = [
  "Suno",
  "Claude Code",
  "Python",
  "FFmpeg",
  "ChatGPT",
  "CapCut",
  "DistroKid",
  "Buffer",
  "YouTube Ads",
].map((name) => ({ name, logo: aiLogos[name] }));
