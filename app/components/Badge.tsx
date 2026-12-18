import type { ReactNode } from "react";

type Tone = "teal" | "amber" | "slate" | "rose";

interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
}

const tones: Record<Tone, string> = {
  teal: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  slate: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
  rose: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
};

export default function Badge({ tone = "teal", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}