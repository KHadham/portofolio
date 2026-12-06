'use client';

import { ADDITIONAL_APPS, EDUCATION, EXPERIENCE } from '@/data/portfolio';

export function CareerSection() {
  return (
    <section id="swe-career-section" className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Professional Experience Timeline */}
        <div className="lg:col-span-7 surface-card rounded-3xl border border-white/10 p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider accent-text">
                Career Track Record
              </div>
              <h3 className="text-xl font-bold text-white mt-0.5">Professional Experience</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
              2018 – Present
            </span>
          </div>

          <div className="space-y-5 border-l border-white/10 pl-5 ml-1.5">
            {EXPERIENCE.map((item) => (
              <div key={item.role} className="relative space-y-1.5">
                <span
                  className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-slate-900 ${item.dotClass}`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-white">{item.role}</h4>
                  <span className={`text-xs font-mono ${item.periodClass}`}>{item.period}</span>
                </div>
                <div className="text-xs font-mono text-slate-400">{item.company}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Additional Shipped Apps Directory */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Education Card */}
          <div className="surface-card rounded-3xl border border-white/10 p-6 space-y-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider accent-text">
                Academic &amp; Training
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">Education</h3>
            </div>
            <div className="space-y-3.5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-semibold text-sm text-white">{edu.degree}</div>
                    <span className={`text-[11px] font-mono ${edu.periodClass}`}>{edu.period}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Extended Project Archive (20+ Apps Delivered) */}
          <div className="surface-card rounded-3xl border border-white/10 p-6 space-y-4 flex-1">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider accent-text">
                Extended Delivery Log
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">Additional Production Systems</h3>
              <p className="text-xs text-slate-400 mt-1">
                Other shipped enterprise, civic, and freelance apps from my CV:
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {ADDITIONAL_APPS.map((app) => (
                <span
                  key={app.name}
                  className="px-2.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-slate-200"
                >
                  <strong className="text-sky-300 font-mono">{app.name}</strong> · {app.summary}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
