/* eslint-disable react/no-unescaped-entities */
"use client";

import { useMemo, useState } from "react";
import { computeScores, DEFAULT_WEIGHTS, getPartDefinitions, getUniverse } from "@/lib/scoring";
import type { PartWeight, StockScore } from "@/lib/scoring";
import { WeightControls } from "@/components/WeightControls";
import { FiltersBar, type ScannerFilters } from "@/components/FiltersBar";
import { StockCard } from "@/components/StockCard";
import { ScoreBadge } from "@/components/ScoreBadge";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/primitives/HoverCard";
import { BrainCircuit, Filter, Layers3, Scale, Zap } from "lucide-react";

const DEFAULT_FILTERS: ScannerFilters = {
  exchange: "ALL",
  status: "High-Conviction",
  minScore: 3.5
};

export default function Home() {
  const [weights, setWeights] = useState<PartWeight>(DEFAULT_WEIGHTS);
  const [filters, setFilters] = useState<ScannerFilters>(DEFAULT_FILTERS);
  const [sector, setSector] = useState("All");

  const scores = useMemo(() => computeScores(weights), [weights]);

  const filteredScores = useMemo(() => {
    return scores.filter((stock) => {
      if (filters.exchange !== "ALL" && stock.exchange !== filters.exchange) return false;
      if (filters.status !== "ALL" && stock.status !== filters.status) return false;
      if (stock.overallScore < filters.minScore) return false;
      if (sector !== "All" && stock.sector !== sector) return false;

      const foundation = stock.partScores.find((part) => part.key === "foundation");
      const moat = stock.partScores.find((part) => part.key === "moat");

      if ((foundation?.score ?? 0) < 3) return false;
      if ((moat?.score ?? 0) < 3) return false;

      return true;
    });
  }, [scores, filters, sector]);

  const sectors = useMemo(() => {
    const unique = new Set(getUniverse().map((stock) => stock.sector));
    return Array.from(unique).sort();
  }, []);

  const topPick = filteredScores[0];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <section className="space-y-8">
        <div className="rounded-3xl border border-slate-800 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.35),_rgba(15,23,42,0.95))] p-10 shadow-[0_20px_60px_-24px_rgba(29,78,216,0.6)] backdrop-blur">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              <Zap className="h-4 w-4" />
              Multibagger OS
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.4rem] text-slate-500">
              7-Stage Diligence Grid
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-black text-white md:text-4xl">
            The Ultimate Multibagger Stock Screener for Indian Equities
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Blend the art and science of investing with a quantitative backbone. This scanner
            stress-tests NSE & BSE listed businesses across governance, business model resilience,
            structural moats, financial flywheels, growth runway, risk guardrails, and valuation
            timing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ScoreBadge label="Foundation Guardrail" score={3} variant="outline" />
            <ScoreBadge label="Moat Minimum" score={3} variant="secondary" />
            <ScoreBadge label="Valuation Discipline" score={3.5} />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr,0.85fr]">
          <WeightControls
            parts={getPartDefinitions()}
            weights={weights}
            onChange={setWeights}
          />
          <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-lg shadow-slate-950/40 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-300">
                  Decision Framework
                </h3>
                <p className="text-xs text-slate-500">
                  Automated curation of structurally compounding businesses with qualitative overlays.
                </p>
              </div>
              <BrainCircuit className="h-6 w-6 text-primary" />
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex gap-3">
                <Scale className="mt-1 h-4 w-4 flex-none text-primary" />
                <span>
                  Framework enforces non-negotiables: governance score below 3.0 or moat score below
                  3.0 triggers an automatic "Avoid".
                </span>
              </li>
              <li className="flex gap-3">
                <Filter className="mt-1 h-4 w-4 flex-none text-primary" />
                <span>
                  Layer filters by exchange, conviction status, composite score, and sector focus to
                  tailor opportunity pipelines.
                </span>
              </li>
              <li className="flex gap-3">
                <Layers3 className="mt-1 h-4 w-4 flex-none text-primary" />
                <span>
                  Hover on any section to unlock the metric stack powering the score; use sliders to
                  change the composite weighting on-the-fly.
                </span>
              </li>
            </ul>
            {topPick && (
              <HoverCard>
                <HoverCardTrigger asChild>
                  <button className="mt-2 w-full rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-primary transition hover:bg-primary/20">
                    Current Alpha Candidate: {topPick.name} ({topPick.ticker})
                  </button>
                </HoverCardTrigger>
                <HoverCardContent className="w-80 border border-primary/40 bg-slate-900/90 p-4 text-xs text-slate-300">
                  <p>{topPick.narrative}</p>
                  <div className="mt-3 flex gap-2 text-[0.65rem]">
                    <span className="rounded-full border border-slate-700 px-2 py-1">
                      Score {topPick.overallScore.toFixed(2)}
                    </span>
                    <span className="rounded-full border border-slate-700 px-2 py-1">
                      Conviction {topPick.conviction}
                    </span>
                    <span className="rounded-full border border-slate-700 px-2 py-1">
                      Risk {topPick.riskScore.toFixed(2)}
                    </span>
                  </div>
                </HoverCardContent>
              </HoverCard>
            )}
          </div>
        </div>
      </section>

      <section className="mt-10 space-y-6">
        <FiltersBar
          filters={filters}
          onChange={setFilters}
          sectors={sectors}
          selectedSector={sector}
          onSectorChange={setSector}
        />

        <div className="space-y-6">
          {filteredScores.length === 0 ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center text-sm text-slate-400">
              No companies cleared the guardrails under the current filters. Ease the thresholds or
              broaden your sector lens.
            </div>
          ) : (
            filteredScores.map((stock) => <StockCard key={stock.ticker} stock={stock} />)
          )}
        </div>
      </section>
    </main>
  );
}
