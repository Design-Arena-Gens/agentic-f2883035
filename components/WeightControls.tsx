import { Slider } from "@/components/primitives/Slider";
import type { PartDefinition, PartKey, PartWeight } from "@/lib/scoring";
import { useMemo } from "react";

type WeightControlsProps = {
  parts: PartDefinition[];
  weights: PartWeight;
  onChange: (weights: PartWeight) => void;
};

export function WeightControls({ parts, weights, onChange }: WeightControlsProps) {
  const normalizedWeights = useMemo(() => {
    const total = Object.values(weights).reduce((acc, weight) => acc + weight, 0);
    return total === 0
      ? weights
      : Object.fromEntries(
          Object.entries(weights).map(([key, value]) => [key, Number((value / total).toFixed(2))])
        ) as Record<PartKey, number>;
  }, [weights]);

  const handleChange = (key: PartKey, value: number[]) => {
    onChange({
      ...weights,
      [key]: Number(value[0].toFixed(2))
    });
  };

  return (
    <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/50 p-6 shadow-lg shadow-slate-950/40 backdrop-blur">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-300">
          Weight Calibration
        </h3>
        <p className="text-xs text-slate-500">
          Tilt the composite score towards the sections you value most. Defaults reflect a
          balanced growth + quality framework.
        </p>
      </div>

      <div className="space-y-4">
        {parts.map((part) => (
          <div key={part.key} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-200">{part.label}</span>
              <span className="text-xs text-slate-400">
                Weight: <strong>{weights[part.key].toFixed(2)}</strong> (
                {normalizedWeights[part.key].toFixed(2)})
              </span>
            </div>
            <Slider
              value={[weights[part.key]]}
              min={0}
              max={1.2}
              step={0.05}
              onValueChange={(value) => handleChange(part.key, value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
