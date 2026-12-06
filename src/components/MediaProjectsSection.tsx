'use client';

import { useState } from 'react';
import { MEDIA_PROJECTS, type MediaDeliverable, type MediaProjectItem } from '@/data/media';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portofolio';

function DeliverableThumbnail({
  item,
  className = 'w-full h-full object-cover',
}: {
  item: MediaDeliverable;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#231222] via-[#2c1528] to-[#130914] flex items-center justify-center text-xs font-mono text-rose-300/70 px-3 text-center">
        {item.filename}
      </div>
    );
  }

  return (
    <img
      src={`${BASE_PATH}/media/${item.thumbnail}`}
      alt={item.label}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function MediaProjectCard({ project }: { project: MediaProjectItem }) {
  const [activeId, setActiveId] = useState<string>(project.deliverables[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(false);

  const active =
    project.deliverables.find((item) => item.id === activeId) ?? project.deliverables[0];

  if (!active) return null;

  const handleSelectCut = (deliverableId: string) => {
    setActiveId(deliverableId);
    setIsPlaying(true);
  };

  return (
    <article className="surface-card rounded-3xl border border-white/10 overflow-hidden fade-swap">
      {/* 16:9 Interactive Preview Player */}
      <div className="relative aspect-video bg-slate-950 border-b border-white/10 overflow-hidden">
        {isPlaying ? (
          <iframe
            key={active.driveFileId}
            src={`https://drive.google.com/file/d/${active.driveFileId}/preview`}
            title={`${project.title} — ${active.label}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <div className="relative w-full h-full group">
            <DeliverableThumbnail
              item={active}
              className="w-full h-full object-cover opacity-85 group-hover:scale-[1.02] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono accent-text">
                {active.filename}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300">
                {project.deliverables.length} Video Cuts
              </span>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="px-5 py-3 rounded-2xl text-sm font-semibold text-slate-950 accent-bg hover:opacity-95 transition inline-flex items-center gap-2.5 shadow-2xl cursor-pointer"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
                <span>Play Preview · {active.label}</span>
              </button>
              <span className="text-xs font-mono text-slate-300/90">
                Streams directly from Google Drive
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Project Metadata & Links */}
      <div className="p-6 sm:p-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-block px-2.5 py-1 rounded-lg accent-soft-bg border accent-border text-[11px] font-mono accent-text">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {project.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">{project.summary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={project.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 accent-bg hover:opacity-90 transition inline-flex items-center gap-1.5"
            >
              <span>Open Google Drive Folder ↗</span>
            </a>
            <a
              href={active.driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition"
            >
              Open Video in Drive ↗
            </a>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Video Cut Switcher Grid */}
        <div className="space-y-3 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Deliverables in Drive Folder ({project.deliverables.length})
            </div>
            {isPlaying ? (
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                className="text-xs font-mono text-slate-400 hover:text-white underline cursor-pointer"
              >
                Stop Preview
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {project.deliverables.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectCut(item.id)}
                  className={`group text-left rounded-2xl border overflow-hidden transition cursor-pointer ${
                    isSelected
                      ? 'accent-soft-bg accent-border ring-1 ring-rose-400/40'
                      : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="relative h-24 bg-slate-900 overflow-hidden">
                    <DeliverableThumbnail
                      item={item}
                      className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <span className="absolute bottom-1.5 right-2 text-[10px] font-mono text-white/90 bg-black/65 px-1.5 py-0.5 rounded">
                      {isSelected && isPlaying ? 'Playing' : 'Preview ▶'}
                    </span>
                  </div>
                  <div className="p-2.5 space-y-0.5">
                    <div className="text-xs font-semibold text-white leading-snug line-clamp-1">
                      {item.label}
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 truncate">
                      {item.filename}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

export function MediaProjectsSection() {
  return (
    <section id="work" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider accent-text">
            Google Drive Media Portfolio
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Selected Productions &amp; Video Cuts
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Watch video deliverables directly or open the source Google Drive folder.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {MEDIA_PROJECTS.map((project) => (
          <MediaProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
