import { motion, AnimatePresence } from "framer-motion";
import type { StockPartScore } from "@/lib/scoring";
import { AlertTriangle, CheckCircle2, Eye } from "lucide-react";

type PartBreakdownProps = {
  part: StockPartScore;
  expanded?: boolean;
};

const statusStyles: Record<
  StockPartScore["status"],
  { icon: React.ReactNode; tone: string; bg: string }
> = {
  Green: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    tone: "text-emerald-300",
    bg: "bg-emerald-500/10 border border-emerald-500/40"
  },
  Monitor: {
    icon: <Eye className="h-4 w-4" />,
    tone: "text-amber-300",
    bg: "bg-amber-500/10 border border-amber-500/40"
  },
  Critical: {
    icon: <AlertTriangle className="h-4 w-4" />,
    tone: "text-rose-300",
    bg: "bg-rose-500/10 border border-rose-500/40"
  }
};

export function PartBreakdown({ part, expanded = false }: PartBreakdownProps) {
  const status = statusStyles[part.status];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/60 p-4 shadow-slate-900/50 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-200">{part.label}</p>
          <p className="text-xs text-slate-400">
            Score: <span className="font-semibold text-white">{part.score.toFixed(2)}</span>
          </p>
        </div>
        <div
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${status.bg} ${status.tone}`}
        >
          {status.icon}
          <span>{part.status}</span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 space-y-2"
          >
            {part.breakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-32 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
                      style={{ width: `${(item.score / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-200">
                    {item.score.toFixed(1)}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
