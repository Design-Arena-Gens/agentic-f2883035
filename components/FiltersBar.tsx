import { ToggleGroup, ToggleGroupItem } from "@/components/primitives/ToggleGroup";
import type { StockScore } from "@/lib/scoring";
import { clsx } from "clsx";

export type ScannerFilters = {
  exchange: "ALL" | "NSE" | "BSE";
  status: "ALL" | StockScore["status"];
  minScore: number;
};

type FiltersBarProps = {
  filters: ScannerFilters;
  onChange: (filters: ScannerFilters) => void;
  sectors: string[];
  selectedSector: string;
  onSectorChange: (sector: string) => void;
};

const scoreOptions = [
  { label: "3.0+", value: 3 },
  { label: "3.5+", value: 3.5 },
  { label: "4.0+", value: 4 },
  { label: "4.3+", value: 4.3 }
];

export function FiltersBar({
  filters,
  onChange,
  sectors,
  selectedSector,
  onSectorChange
}: FiltersBarProps) {
  return (
    <div className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-lg shadow-slate-950/40 md:grid-cols-3">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Exchange
        </p>
        <ToggleGroup
          type="single"
          value={filters.exchange}
          onValueChange={(value) =>
            onChange({ ...filters, exchange: (value || "ALL") as ScannerFilters["exchange"] })
          }
          className="flex gap-2"
        >
          {["ALL", "NSE", "BSE"].map((item) => (
            <ToggleGroupItem key={item} value={item} className="flex-1">
              {item}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Conviction Status
        </p>
        <ToggleGroup
          type="single"
          value={filters.status}
          onValueChange={(value) =>
            onChange({
              ...filters,
              status: (value || "ALL") as ScannerFilters["status"]
            })
          }
          className="flex gap-2"
        >
          {["ALL", "High-Conviction", "Watchlist", "Avoid"].map((item) => (
            <ToggleGroupItem key={item} value={item} className="flex-1">
              {item.replace("-", "\u00A0")}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Minimum Composite Score
        </p>
        <div className="flex flex-wrap gap-2">
          {scoreOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => onChange({ ...filters, minScore: option.value })}
              className={clsx(
                "rounded-full border px-3 py-1 text-xs font-semibold transition",
                filters.minScore === option.value
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-slate-700 text-slate-300 hover:border-primary/40 hover:text-primary"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="md:col-span-3">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Focus Sector
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            onClick={() => onSectorChange("All")}
            className={clsx(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              selectedSector === "All"
                ? "border-primary bg-primary/20 text-primary"
                : "border-slate-700/80 text-slate-300 hover:border-primary/40 hover:text-primary"
            )}
          >
            All
          </button>
          {sectors.map((sector) => (
            <button
              key={sector}
              onClick={() => onSectorChange(sector)}
              className={clsx(
                "rounded-full border px-3 py-1 text-xs font-medium transition",
                selectedSector === sector
                  ? "border-primary bg-primary/20 text-primary"
                  : "border-slate-700/80 text-slate-300 hover:border-primary/40 hover:text-primary"
              )}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
