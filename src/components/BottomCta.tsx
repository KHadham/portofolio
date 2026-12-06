'use client';

import { CONTACT_EMAIL, type ModeConfig } from '@/data/portfolio';

interface BottomCtaProps {
  config: ModeConfig;
  onOpenContact: () => void;
  onCopyEmail: () => void;
}

export function BottomCta({ config, onOpenContact, onCopyEmail }: BottomCtaProps) {
  return (
    <section className="surface-card rounded-3xl border accent-border p-7 sm:p-10 text-center space-y-5 relative overflow-hidden">
      <div className="text-xs font-mono uppercase tracking-widest accent-text">
        {config.ctaEyebrow}
      </div>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white max-w-2xl mx-auto leading-tight">
        {config.ctaTitle}
      </h2>
      <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">{config.ctaDesc}</p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenContact}
          className="px-6 py-3 rounded-2xl text-sm font-semibold text-slate-950 accent-bg hover:opacity-90 transition cursor-pointer"
        >
          Start a Conversation
        </button>
        <button
          type="button"
          onClick={onCopyEmail}
          className="px-6 py-3 rounded-2xl text-sm font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition cursor-pointer"
        >
          {CONTACT_EMAIL}
        </button>
        <a
          href="https://github.com/KHadham"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-3 rounded-2xl text-sm font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition"
        >
          github.com/KHadham
        </a>
      </div>
    </section>
  );
}
