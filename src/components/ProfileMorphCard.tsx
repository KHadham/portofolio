'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { MODE_ORDER, PROFILE_META, type ModeKey } from '@/data/portfolio';
import { ProfileIllustration } from './ProfileIllustrations';

interface ProfileMorphCardProps {
  mode: ModeKey;
  shapeLabel: string;
  morphRequest: { from: ModeKey | null; to: ModeKey; seq: number };
  onSelectMode: (mode: ModeKey) => void;
  onReplayMorph: () => void;
}

const SPIKE_ACTIVE_CLASSES: Record<ModeKey, string> = {
  swe: 'border-sky-400/70 bg-sky-500/10 ring-1 ring-sky-400/40 scale-[1.02]',
  field: 'border-amber-400/70 bg-amber-500/10 ring-1 ring-amber-400/40 scale-[1.02]',
  media: 'border-rose-400/70 bg-rose-500/10 ring-1 ring-rose-400/40 scale-[1.02]',
};

export function ProfileMorphCard({
  mode,
  shapeLabel,
  morphRequest,
  onSelectMode,
  onReplayMorph,
}: ProfileMorphCardProps) {
  const [baseMode, setBaseMode] = useState<ModeKey>(morphRequest.to);
  const [topMode, setTopMode] = useState<ModeKey | null>(null);
  const [split, setSplit] = useState('0%');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showDivider, setShowDivider] = useState(false);
  const [statusPill, setStatusPill] = useState(`Profile · ${PROFILE_META[mode].shortLabel}`);

  const viewportRef = useRef<HTMLDivElement>(null);
  const cleanupTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const { from, to } = morphRequest;
    const toMeta = PROFILE_META[to];

    if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current);
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!from || from === to || prefersReducedMotion) {
      setIsAnimating(false);
      setBaseMode(to);
      setTopMode(null);
      setSplit('0%');
      setShowDivider(false);
      setStatusPill(`Profile · ${toMeta.shortLabel}`);
      return;
    }

    const fromMeta = PROFILE_META[from];
    const goingForward = MODE_ORDER[to] > MODE_ORDER[from];

    setIsAnimating(false);
    setStatusPill(`${fromMeta.shortLabel} → ${toMeta.shortLabel}`);

    let startSplit: string;
    let endSplit: string;
    if (goingForward) {
      setTopMode(from);
      setBaseMode(to);
      startSplit = '100%';
      endSplit = '0%';
    } else {
      setTopMode(to);
      setBaseMode(from);
      startSplit = '0%';
      endSplit = '100%';
    }

    setSplit(startSplit);
    setShowDivider(true);

    rafRef.current = window.requestAnimationFrame(() => {
      if (viewportRef.current) {
        void viewportRef.current.offsetWidth;
      }
      setIsAnimating(true);
      rafRef.current = window.requestAnimationFrame(() => {
        setSplit(endSplit);
      });
    });

    cleanupTimerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
      setBaseMode(to);
      setTopMode(null);
      setShowDivider(false);
      setStatusPill(`Profile · ${toMeta.shortLabel}`);
    }, 900);

    return () => {
      if (cleanupTimerRef.current) window.clearTimeout(cleanupTimerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [morphRequest]);

  const currentMeta = PROFILE_META[mode];

  return (
    <div className="lg:col-span-6">
      <div className="surface-card rounded-3xl border border-white/10 p-4 sm:p-5 space-y-4 shadow-2xl">
        {/* Card Top Meta Bar */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Profile Illustration · Auto-Wipe
            </div>
            <div className="text-sm font-bold text-white mt-0.5">{shapeLabel}</div>
          </div>
          <button
            type="button"
            onClick={onReplayMorph}
            title="Replay slider wipe transition"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5 accent-text"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span>Replay Wipe</span>
          </button>
        </div>

        {/* Undraggable Before-After Slider Profile Stage */}
        <div
          ref={viewportRef}
          style={{ '--split': split } as CSSProperties}
          className={`undraggable-ba-viewport w-full h-[270px] sm:h-[320px] lg:h-[340px] rounded-2xl overflow-hidden border border-white/15 bg-slate-950 ${
            isAnimating ? 'is-animating' : ''
          }`}
          aria-label="Undraggable profile illustration transition between skill shapes"
        >
          {/* Base Layer (Revealed Illustration) */}
          <div className="absolute inset-0 w-full h-full">
            <ProfileIllustration mode={baseMode} />
          </div>

          {/* Top Clipped Layer (Wipes away or wipes in on tab press) */}
          <div className="undraggable-ba-top absolute inset-0 w-full h-full">
            {topMode ? <ProfileIllustration mode={topMode} /> : null}
          </div>

          {/* Active / Transitioning Status Badge */}
          <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-mono text-slate-200 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full accent-bg" />
            <span>{statusPill}</span>
          </div>

          {/* Locked Undraggable Badge */}
          <div className="absolute top-3 right-3 z-10 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-slate-400 flex items-center gap-1">
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span>Tab-Driven</span>
          </div>

          {/* Sweeping Undraggable Divider Line */}
          <div
            style={{ opacity: showDivider ? 1 : 0 }}
            className="undraggable-ba-divider absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
          >
            <div className="w-[2px] flex-1 bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.85)]" />
            <div className="my-1 px-2 py-1.5 rounded-full bg-slate-950/95 border border-white/40 shadow-2xl flex items-center justify-center">
              <svg
                className="w-3.5 h-3.5 accent-text"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </div>
            <div className="w-[2px] flex-1 bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.85)]" />
          </div>
        </div>

        {/* 3 Clickable Shape Selector Spikes (Trigger the Wipe Directly) */}
        <div className="grid grid-cols-3 gap-2">
          {(['swe', 'field', 'media'] as ModeKey[]).map((key) => {
            const meta = PROFILE_META[key];
            const isActive = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectMode(key)}
                className={`spike-card group text-left rounded-2xl p-2.5 sm:p-3 border transition-all flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? SPIKE_ACTIVE_CLASSES[key]
                    : 'border-white/5 bg-white/[0.02] opacity-65 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`inline-block w-2 h-2 rounded-full shrink-0 ${meta.dotClass}`} />
                  <span className="font-bold text-xs sm:text-sm text-white leading-tight truncate">
                    {meta.spikeLabel}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-1 leading-snug">{meta.spikeSub}</div>
              </button>
            );
          })}
        </div>

        {/* Illustration Caption */}
        <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[11px] sm:text-xs text-slate-400">
          <span>{currentMeta.caption}</span>
          <span className="font-mono accent-text shrink-0 ml-2 hidden sm:inline">
            Tap tabs to morph
          </span>
        </div>
      </div>
    </div>
  );
}
