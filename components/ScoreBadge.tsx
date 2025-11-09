import { clsx } from "clsx";

type ScoreBadgeProps = {
  label: string;
  score: number;
  variant?: "primary" | "secondary" | "outline";
  emphasis?: boolean;
};

export function ScoreBadge({
  label,
  score,
  variant = "primary",
  emphasis = false
}: ScoreBadgeProps) {
  const colorMap: Record<typeof variant, string> = {
    primary:
      "bg-primary/20 text-primary border border-primary/40 shadow-sm shadow-primary/20",
    secondary:
      "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40",
    outline: "border border-slate-500 text-slate-200"
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
        colorMap[variant],
        emphasis && "ring-2 ring-offset-2 ring-offset-slate-900 ring-primary"
      )}
    >
      <span>{label}</span>
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[0.7rem] font-bold text-white">
        {score.toFixed(1)}
      </span>
    </span>
  );
}
