'use client';

import type { MetricItem, ModeKey } from '@/data/portfolio';

interface MetricsStripProps {
  mode: ModeKey;
  metrics: MetricItem[];
}

export function MetricsStrip({ mode, metrics }: MetricsStripProps) {
  return (
    <section aria-label="Key Proof Metrics">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div
            key={`${mode}-${m.label}`}
            className="surface-card rounded-2xl border border-white/10 p-5 fade-swap"
          >
            <div className="text-2xl sm:text-3xl font-extrabold accent-text tracking-tight">
              {m.value}
            </div>
            <div className="text-sm font-semibold text-white mt-1">{m.label}</div>
            <div className="text-xs text-slate-400 font-mono mt-1">{m.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
