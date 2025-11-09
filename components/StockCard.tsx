import { useState } from "react";
import { PartBreakdown } from "@/components/PartBreakdown";
import { ScoreBadge } from "@/components/ScoreBadge";
import type { StockScore } from "@/lib/scoring";
import {
  ChevronDown,
  ChevronRight,
  Factory,
  GaugeCircle,
  ShieldCheck,
  Sparkle,
  Target,
  TrendingUp
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type StockCardProps = {
  stock: StockScore;
};

const statusStyles: Record<
  StockScore["status"],
  { bg: string; text: string; border: string; label: string }
> = {
  "High-Conviction": {
    bg: "bg-emerald-500/10",
    text: "text-emerald-300",
    border: "border border-emerald-500/40",
    label: "High Conviction"
  },
  Watchlist: {
    bg: "bg-amber-500/10",
    text: "text-amber-300",
    border: "border border-amber-500/40",
    label: "Watch Closely"
  },
  Avoid: {
    bg: "bg-rose-500/10",
    text: "text-rose-300",
    border: "border border-rose-500/40",
    label: "Avoid for Now"
  }
};

export function StockCard({ stock }: StockCardProps) {
  const [open, setOpen] = useState(stock.status === "High-Conviction");
  const status = statusStyles[stock.status];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/60 shadow-[0_20px_60px_-24px_rgba(2,6,23,0.9)] backdrop-blur">
      <div className="grid gap-6 p-6 md:grid-cols-[1.3fr,1fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-slate-700/70 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300">
              {stock.ticker}
            </span>
            <h2 className="text-lg font-bold text-white">{stock.name}</h2>
            <span className="rounded-full border border-slate-800 px-2 py-0.5 text-[0.65rem] uppercase tracking-wide text-slate-400">
              {stock.exchange}
            </span>
          </div>
          <p className="text-sm text-slate-300">{stock.notes}</p>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${status.bg} ${status.text} ${status.border}`}
            >
              <ShieldCheck className="h-4 w-4" />
              {status.label}
            </span>
            <span className="text-xs text-slate-500">
              Updated {new Date(stock.lastUpdated).toLocaleDateString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric"
              })}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/80 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  Composite
                </span>
                <GaugeCircle className="h-4 w-4 text-primary" />
              </div>
              <p className="text-2xl font-bold text-white">{stock.overallScore.toFixed(2)}</p>
              <p className="text-xs text-slate-500">
                Conviction: <span className="font-semibold text-emerald-300">{stock.conviction}</span>
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <ScoreBadge label="Quality" score={stock.qualityScore} variant="outline" />
              <ScoreBadge label="Moat" score={stock.moatStrength} variant="secondary" />
              <ScoreBadge label="Risk" score={stock.riskScore} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <DataPoint
              icon={<Factory className="h-4 w-4 text-primary" />}
              label="Sector"
              value={stock.sector}
            />
            <DataPoint
              icon={<TrendingUp className="h-4 w-4 text-primary" />}
              label="Structural Growth"
              value={stock.structuralGrowth.toFixed(2)}
            />
            <DataPoint
              icon={<Sparkle className="h-4 w-4 text-primary" />}
              label="Valuation Comfort"
              value={stock.valuationComfort.toFixed(2)}
            />
          </div>
          <div className="rounded-2xl border border-slate-800/70 bg-gradient-to-r from-primary/10 via-blue-900/20 to-emerald-600/10 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Target className="h-4 w-4 text-primary" />
              Investment Lens
            </div>
            <p className="mt-1 text-xs text-slate-300">{stock.narrative}</p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            className="flex w-full items-center justify-between rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-300 transition hover:border-primary hover:text-primary"
            onClick={() => setOpen((prev) => !prev)}
          >
            Deep Dive Metrics
            {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="breakdown"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-3"
              >
                {stock.partScores.map((part) => (
                  <PartBreakdown key={part.key} part={part} expanded />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

type DataPointProps = {
  icon: React.ReactNode;
  label: string;
  value: string | number;
};

function DataPoint({ icon, label, value }: DataPointProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-800/70 bg-slate-900/60 p-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
        {icon}
      </div>
      <div>
        <p className="text-[0.65rem] uppercase tracking-wide text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-100">{value}</p>
      </div>
    </div>
  );
}
