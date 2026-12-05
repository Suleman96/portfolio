import {
  ArrowLeftRight, ArrowRight, ArrowUpRight, Ban, BookOpen, Bot, Car, Cog, Cpu, EyeOff, Globe, HeartPulse,
  Mail, Target, Wrench, ScanSearch, Server, ShieldCheck, Trophy, Waves, type LucideIcon,
} from 'lucide-react';

/** Each project and skill group names its icon by a short glyph in data.ts; this maps it to a Lucide icon. */
const byGlyph: Record<string, LucideIcon> = {
  '⚙': Cog, '⚽': Trophy, '◎': ScanSearch, '⬡': Globe, '⇄': ArrowLeftRight, '◌': Bot, '❖': BookOpen,
  '✦': ShieldCheck, '◐': EyeOff, '➤': Car, '≋': Wrench, '↗': Target, '✉': Mail, '♡': HeartPulse,
  '∿': Waves, '▣': Server,
};

export function Glyph({ glyph, size = 20 }: { glyph: string; size?: number }) {
  const Icon = byGlyph[glyph] ?? (glyph ? Cpu : Ban);
  return <Icon size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
}

/** A small arrow after a link label: "out" for other sites, "on" for pages here. */
export function Arrow({ out = false }: { out?: boolean }) {
  const Icon = out ? ArrowUpRight : ArrowRight;
  return <Icon className="arrow" size={16} strokeWidth={2} aria-hidden="true" focusable="false" />;
}
