'use client';

import type { ModeKey } from '@/data/portfolio';

interface HeaderProps {
  mode: ModeKey;
  subtitle: string;
  onSelectMode: (mode: ModeKey) => void;
  onCopyEmail: () => void;
  onOpenContact: () => void;
}

const NAV_TABS: Array<{ key: ModeKey; label: string; dotClass: string }> = [
  { key: 'swe', label: 'SWE', dotClass: 'bg-sky-400' },
  { key: 'field', label: 'Field Ops', dotClass: 'bg-amber-400' },
  { key: 'media', label: 'Media', dotClass: 'bg-rose-400' },
];

export function Header({
  mode,
  subtitle,
  onSelectMode,
  onCopyEmail,
  onOpenContact,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/50 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          {/* Identity Brand */}
          <div className="flex items-center justify-between">
            <a href="#top" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl accent-soft-bg border accent-border flex items-center justify-center font-mono font-bold text-sm accent-text group-hover:scale-105 transition-transform">
                KI
              </div>
              <div>
                <div className="font-bold text-base tracking-tight text-white leading-tight">
                  Khadam Ikhwanus S
                </div>
                <div className="text-xs text-slate-400 font-mono">{subtitle}</div>
              </div>
            </a>

            {/* Mobile Contact Trigger */}
            <button
              type="button"
              onClick={onOpenContact}
              className="md:hidden px-3 py-2 rounded-xl text-xs font-semibold text-slate-950 accent-bg hover:opacity-90 transition cursor-pointer"
            >
              Connect
            </button>
          </div>

          {/* Interactive Shape Mode Switcher (3 Pillars) */}
          <nav aria-label="Skill Shape Switcher" className="w-full md:w-auto">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-white/5 border border-white/10">
              {NAV_TABS.map((tab) => {
                const isActive = mode === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectMode(tab.key)}
                    className={`mode-btn px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-white/15 text-white shadow-sm font-semibold'
                        : 'font-medium text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full hidden sm:inline-block ${tab.dotClass}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Desktop Quick Action */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://github.com/KHadham"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition cursor-pointer"
            >
              Copy Email
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 accent-bg hover:opacity-90 transition cursor-pointer"
            >
              Inquire / Book
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
