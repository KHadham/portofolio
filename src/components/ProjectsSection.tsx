'use client';

import type { ModeConfig, ModeKey, ProjectItem } from '@/data/portfolio';

interface ProjectsSectionProps {
  mode: ModeKey;
  config: ModeConfig;
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  mode,
  config,
  projects,
  onOpenProject,
}: ProjectsSectionProps) {
  return (
    <section id="work" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider accent-text">
            {config.workEyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {config.workHeading}
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">{config.workSub}</p>
        </div>
      </div>

      {/* Dynamic Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article
            key={`${mode}-${project.id}`}
            className="surface-card group rounded-3xl border border-white/10 hover:border-white/25 overflow-hidden flex flex-col fade-swap hover:-translate-y-1"
          >
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="w-full h-full text-left flex flex-col justify-between cursor-pointer"
            >
              <div className="w-full">
                {/* Card Media */}
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      img.onerror = null;
                      img.src = project.fallback;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <span
                    className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono backdrop-blur-md ${project.badgeColor}`}
                  >
                    {project.pillarLabel}
                  </span>
                </div>

                {/* Card Text */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:accent-text transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="w-full px-6 pb-6 pt-2 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-medium accent-text">
                  <span>Read Case Breakdown</span>
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
