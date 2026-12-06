'use client';

import type { ModeConfig, ModeKey } from '@/data/portfolio';

interface DossierToolkitSectionProps {
  mode: ModeKey;
  config: ModeConfig;
}

export function DossierToolkitSection({ mode, config }: DossierToolkitSectionProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Static Operating Dossier */}
      <div className="lg:col-span-5 surface-card rounded-3xl border border-white/10 p-6 sm:p-7 space-y-5 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-lg accent-soft-bg border accent-border text-[11px] font-mono accent-text uppercase tracking-wider">
            {config.dossierTag}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
            {config.dossierTitle}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">{config.dossierBody}</p>
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10">
          {config.dossierBullets.map((text) => (
            <div
              key={`${mode}-${text}`}
              className="flex items-start gap-2.5 text-sm text-slate-300 fade-swap"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full accent-bg shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Stack / Gear / Production Kit */}
      <div className="lg:col-span-7 surface-card rounded-3xl border border-white/10 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-white">{config.toolkitTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{config.toolkitSub}</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
            {config.toolkitBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {config.toolkit.map((group) => (
            <div
              key={`${mode}-${group.title}`}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3 fade-swap"
            >
              <div className="text-xs font-mono uppercase tracking-wider accent-text font-semibold">
                {group.title}
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-slate-200 flex items-center gap-2">
                    <svg
                      className="w-3.5 h-3.5 text-slate-500 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
