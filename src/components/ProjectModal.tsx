'use client';

import { useEffect, useId, useRef } from 'react';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
}

function isOutsideDialog(e: PointerEvent, dialog: HTMLDialogElement): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  );
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutsideDialog(e, dialog);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutsideDialog(e, dialog)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-transparent p-0 text-inherit shadow-2xl"
    >
      {project ? (
        <div className="surface-card w-full rounded-3xl">
          <div className="relative h-56 sm:h-64 bg-slate-900">
            <img
              src={project.image}
              alt={project.title}
              onError={(e) => {
                const img = e.currentTarget;
                img.onerror = null;
                img.src = project.fallback;
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project case study"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
            <div className="absolute bottom-4 left-6 right-6 space-y-1.5">
              <span className="inline-block px-2.5 py-1 rounded-lg bg-black/60 border border-white/20 text-[11px] font-mono accent-text">
                {project.pillarLabel}
              </span>
              <h1 id={titleId} className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {project.title}
              </h1>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1">
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  The Messy Problem
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{project.problem}</p>
              </div>
              <div className="rounded-2xl accent-soft-bg border accent-border p-4 space-y-1">
                <div className="text-[11px] font-mono uppercase accent-text">Tangible Outcome</div>
                <p className="text-sm text-slate-100 leading-relaxed">{project.outcome}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase text-slate-400">Execution Breakdown</div>
              <p className="text-sm text-slate-300 leading-relaxed">{project.details}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-white/5 border border-white/10 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onInquire(project.title)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 accent-bg hover:opacity-90 cursor-pointer"
              >
                Ask About This Work
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
