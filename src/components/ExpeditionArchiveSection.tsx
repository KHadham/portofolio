'use client';

import { useMemo, useState } from 'react';
import { TRIP_ALBUMS, TRIPS_STATS, type TripAlbumItem } from '@/data/trips';

type FilterKey =
  | 'all'
  | 'Mountains'
  | 'Waterfalls & Nature'
  | 'Islands & Beaches'
  | 'safa'
  | 'jangan_dirumahaja';

const INITIAL_VISIBLE = 12;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/portofolio';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'Mountains', label: 'Mountains' },
  { key: 'Waterfalls & Nature', label: 'Waterfalls & Nature' },
  { key: 'Islands & Beaches', label: 'Islands & Beaches' },
  { key: 'safa', label: 'Safa / Savana' },
  { key: 'jangan_dirumahaja', label: '#jangan_dirumahaja' },
];

function matchesFilter(trip: TripAlbumItem, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'safa' || filter === 'jangan_dirumahaja') {
    return trip.series.includes(filter);
  }
  return trip.category === filter;
}

function TripAlbumCard({ trip }: { trip: TripAlbumItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showCover = Boolean(trip.cover) && !imgFailed;

  const seriesLabel =
    trip.series.length > 0
      ? trip.series[0] === 'safa'
        ? 'Safa / Savana'
        : trip.series[0] === 'jangan_dirumahaja'
          ? '#jangan_dirumahaja'
          : 'Jandira'
      : null;

  return (
    <a
      href={trip.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col justify-between transition hover:-translate-y-0.5"
    >
      <div>
        <div className="relative h-36 overflow-hidden bg-gradient-to-br from-[#162216] via-[#1b2416] to-[#2e2412]">
          {showCover ? (
            <img
              src={`${BASE_PATH}/trips/${trip.cover}`}
              alt={trip.title}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-amber-300/60">
              Expedition Album
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono accent-text">
            {trip.category}
          </span>

          {seriesLabel ? (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-[10px] font-mono text-slate-300 max-w-[45%] truncate">
              {seriesLabel}
            </span>
          ) : null}
        </div>

        <div className="p-4 pb-3">
          <h4 className="text-sm font-semibold text-white leading-snug group-hover:accent-text transition-colors line-clamp-2">
            {trip.title}
          </h4>
        </div>
      </div>

      <div className="px-4 pb-4 pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono">
        <span className="text-slate-400">{trip.itemCount} items</span>
        <span className="accent-text group-hover:translate-x-0.5 transition-transform">
          View Album ↗
        </span>
      </div>
    </a>
  );
}

export function ExpeditionArchiveSection() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const filterCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: TRIP_ALBUMS.length,
      Mountains: 0,
      'Waterfalls & Nature': 0,
      'Islands & Beaches': 0,
      safa: 0,
      jangan_dirumahaja: 0,
    };
    for (const trip of TRIP_ALBUMS) {
      if (trip.category === 'Mountains') counts.Mountains += 1;
      else if (trip.category === 'Waterfalls & Nature') counts['Waterfalls & Nature'] += 1;
      else if (trip.category === 'Islands & Beaches') counts['Islands & Beaches'] += 1;
      if (trip.series.includes('safa')) counts.safa += 1;
      if (trip.series.includes('jangan_dirumahaja')) counts.jangan_dirumahaja += 1;
    }
    return counts;
  }, []);

  const filteredTrips = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRIP_ALBUMS.filter((trip) => {
      if (!matchesFilter(trip, activeFilter)) return false;
      if (!q) return true;
      return (
        trip.title.toLowerCase().includes(q) ||
        trip.category.toLowerCase().includes(q) ||
        trip.series.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, activeFilter]);

  const visibleTrips = filteredTrips.slice(0, visibleCount);
  const formattedMediaCount = TRIPS_STATS.totalMedia.toLocaleString('en-US');

  const handleSelectFilter = (next: FilterKey) => {
    setActiveFilter(next);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section id="work" className="space-y-6">
      <div className="surface-card rounded-3xl border border-white/10 p-6 sm:p-7 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider accent-text">
              Verified Google Photos Archive
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Field Expedition Log
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {TRIPS_STATS.totalTrips} shared trip albums · {formattedMediaCount} photos &amp; clips
              documented (2016 – 2025).
            </p>
          </div>

          <div className="w-full md:w-72">
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search mountain, curug, island..."
              aria-label="Search trip albums"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white/40"
            />
          </div>
        </div>

        {/* Category & Series Filter Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter trip albums">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFilter(f.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition cursor-pointer ${
                  isActive
                    ? 'accent-soft-bg accent-border accent-text font-semibold'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {f.label} ({filterCounts[f.key]})
              </button>
            );
          })}
        </div>

        {/* Trip Cards Grid */}
        {visibleTrips.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center space-y-2">
            <p className="text-sm text-slate-300">No trip albums match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveFilter('all');
                setVisibleCount(INITIAL_VISIBLE);
              }}
              className="text-xs font-mono accent-text underline cursor-pointer"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTrips.map((trip) => (
              <TripAlbumCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {(filteredTrips.length > visibleCount || visibleCount > INITIAL_VISIBLE) && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {filteredTrips.length > visibleCount ? (
              <>
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 accent-bg hover:opacity-90 transition cursor-pointer"
                >
                  Show 24 More
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredTrips.length)}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 transition cursor-pointer"
                >
                  Show All ({filteredTrips.length})
                </button>
              </>
            ) : null}

            {visibleCount > INITIAL_VISIBLE ? (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white bg-white/[0.03] border border-white/10 transition cursor-pointer"
              >
                Show Less
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
