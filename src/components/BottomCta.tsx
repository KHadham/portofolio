'use client';

import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER,
  WHATSAPP_PREFILL,
  type ModeConfig,
  type ModeKey,
} from '@/data/portfolio';

interface BottomCtaProps {
  mode: ModeKey;
  config: ModeConfig;
  onCopyEmail: () => void;
}

export function BottomCta({ mode, config, onCopyEmail }: BottomCtaProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_PREFILL[mode],
  )}`;

  return (
    <aside
      aria-label="Direct Contact Bar"
      className="sticky bottom-0 z-40 backdrop-blur-xl bg-black/75 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
        <div className="min-w-0 space-y-0.5">
          <div className="text-[11px] font-mono uppercase tracking-wider accent-text">
            {config.ctaEyebrow}
          </div>
          <h2 className="text-sm sm:text-base font-bold text-white leading-snug truncate">
            {config.ctaTitle}
          </h2>
          <p className="hidden lg:block text-xs text-slate-400 truncate max-w-xl">
            {config.ctaDesc}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 accent-bg hover:opacity-90 transition inline-flex items-center gap-2 whitespace-nowrap"
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.81 14.08c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.13.65-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.13.08.72-.17 1.42Z" />
            </svg>
            <span>Start a Conversation</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="hidden md:inline-flex px-3.5 py-2.5 rounded-xl text-xs font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition cursor-pointer whitespace-nowrap"
          >
            {CONTACT_EMAIL}
          </button>

          <a
            href="https://github.com/KHadham"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex px-3.5 py-2.5 rounded-xl text-xs font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition whitespace-nowrap"
          >
            GitHub
          </a>
        </div>
      </div>
    </aside>
  );
}
