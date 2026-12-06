'use client';

import type { ModeConfig, ModeKey } from '@/data/portfolio';
import { ProfileMorphCard } from './ProfileMorphCard';

interface HeroSectionProps {
  mode: ModeKey;
  config: ModeConfig;
  morphRequest: { from: ModeKey | null; to: ModeKey; seq: number };
  onSelectMode: (mode: ModeKey) => void;
  onReplayMorph: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  mode,
  config,
  morphRequest,
  onSelectMode,
  onReplayMorph,
  onOpenContact,
}: HeroSectionProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
      {/* Dynamic Persona Copy */}
      <div className="lg:col-span-6 space-y-6">
        {/* Active Mode Pill */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full accent-soft-bg border accent-border">
          <span className="w-2 h-2 rounded-full accent-bg animate-pulse" />
          <span className="text-xs font-mono font-medium accent-text tracking-wide uppercase">
            {config.badge}
          </span>
        </div>

        <h1
          key={`title-${mode}`}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12] fade-swap"
        >
          {config.title}
        </h1>

        <p
          key={`desc-${mode}`}
          className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl fade-swap"
        >
          {config.desc}
        </p>

        {/* CTA Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#work"
            className="px-5 py-3 rounded-2xl text-sm font-semibold text-slate-950 accent-bg hover:opacity-90 transition inline-flex items-center gap-2 shadow-lg"
          >
            {config.primaryCta}
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="px-5 py-3 rounded-2xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 transition cursor-pointer"
          >
            {config.secondaryCta}
          </button>
        </div>

        {/* Availability & Direct Share Hint */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-slate-400 font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Mon–Fri: Senior React Native &amp; Fullstack SWE
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Weekends &amp; Holidays: Field &amp; Media Ops
          </span>
        </div>
      </div>

      {/* Undraggable Slider Profile Illustration & Shape Switcher Card */}
      <ProfileMorphCard
        mode={mode}
        shapeLabel={config.shapeLabel}
        morphRequest={morphRequest}
        onSelectMode={onSelectMode}
        onReplayMorph={onReplayMorph}
      />
    </section>
  );
}
