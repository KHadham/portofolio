'use client';

import type { ModeKey } from '@/data/portfolio';

interface FooterProps {
  onSelectMode: (mode: ModeKey) => void;
}

export function Footer({ onSelectMode }: FooterProps) {
  return (
    <footer className="border-t border-white/10 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
        <div>
          © 2026 Khadam Ikhwanus S · (+62) 896 4384 9077 · Built as a static proof-of-work dossier.
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/KHadham"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            github.com/KHadham
          </a>
          <button
            type="button"
            onClick={() => onSelectMode('swe')}
            className="hover:text-white transition cursor-pointer"
          >
            #swe
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('field')}
            className="hover:text-white transition cursor-pointer"
          >
            #field
          </button>
          <button
            type="button"
            onClick={() => onSelectMode('media')}
            className="hover:text-white transition cursor-pointer"
          >
            #media
          </button>
        </div>
      </div>
    </footer>
  );
}
