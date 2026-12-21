import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

type RangeKey = 'all' | '182' | '90';

const RANGE_OPTIONS: { key: RangeKey; label: string }[] = [
  { key: 'all', label: 'Full year' },
  { key: '182', label: '6 months' },
  { key: '90', label: '90 days' },
];

const LEVEL_COLORS: Record<number, string> = {
  0: '#eef2f6',
  1: '#99f6e4',
  2: '#2dd4bf',
  3: '#0d9488',
  4: '#115e59',
};

const fmtLong = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const fmtMonth = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  timeZone: 'UTC',
});

const fmtShort = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

function toDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`);
}

function plural(n: number, word: string) {
  return `${n.toLocaleString('en-GB')} ${word}${n === 1 ? '' : 's'}`;
}

export function CommitLog() {
  const [allDays, setAllDays] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [range, setRange] = useState<RangeKey>('all');
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`,
        );
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as { contributions?: ContributionDay[] };
        if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
          throw new Error('No contribution records returned');
        }
        if (!cancelled) {
          setAllDays(data.contributions);
        }
      } catch {
        if (!cancelled) {
          setError('Live GitHub contribution data is temporarily unavailable.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleDays = useMemo(() => {
    if (allDays.length === 0) return [];
    if (range === 'all') return allDays;
    const count = Number(range);
    return allDays.slice(Math.max(0, allDays.length - count));
  }, [allDays, range]);

  const stats = useMemo(() => {
    let total = 0;
    let active = 0;
    let run = 0;
    let longest = 0;
    let peak: ContributionDay | null = null;
    for (const day of visibleDays) {
      total += day.count;
      if (day.count > 0) {
        active += 1;
        run += 1;
        if (run > longest) longest = run;
        if (!peak || day.count > peak.count) peak = day;
      } else {
        run = 0;
      }
    }
    return { total, active, longest, peak };
  }, [visibleDays]);

  const { weeks, monthLabels } = useMemo(() => {
    if (visibleDays.length === 0) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { col: number; label: string }[],
      };
    }
    const firstDow = toDate(visibleDays[0].date).getUTCDay();
    const padded: (ContributionDay | null)[] = Array(firstDow).fill(null).concat(visibleDays);
    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const col = padded.slice(i, i + 7);
      while (col.length < 7) col.push(null);
      cols.push(col);
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((col, colIdx) => {
      const firstReal = col.find((d) => d !== null);
      if (!firstReal) return;
      const d = toDate(firstReal.date);
      const m = d.getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ col: colIdx, label: fmtMonth.format(d) });
        lastMonth = m;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [visibleDays]);

  return (
    <section
      id="activity"
      aria-labelledby="activity-title"
      className="py-24 sm:py-32 border-b border-black/10 bg-[#fafafa]"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <header className="mb-12 sm:mb-14 max-w-3xl">
          <p className="font-mono text-xs text-[#64748b] flex items-center gap-3 mb-4">
            <span className="text-[#0f766e] font-semibold tabular-nums">02</span>
            <span>Commit log</span>
          </p>
          <h2
            id="activity-title"
            className="font-display font-light text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.04] tracking-[-0.035em] text-[#0f172a]"
          >
            A year of building,{' '}
            <em className="font-display-italic text-[#0f766e]">one square</em> at a
            time.
          </h2>
        </header>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-8 shadow-[0_20px_50px_-34px_rgba(13,148,136,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Contribution time range"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#f1f5f9] border border-slate-200/80 w-fit"
            >
              {RANGE_OPTIONS.map((opt) => {
                const active = range === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRange(opt.key)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0f766e] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#334155] hover:text-[#0f766e] transition-colors"
            >
              github.com/{PROFILE.githubUsername}{' '}
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0f766e]" />
            </a>
          </div>

          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-5 border-y border-slate-200/80">
            <div className="space-y-1">
              <dt className="font-mono text-[11px] text-[#64748b]">Contributions</dt>
              <dd className="font-display font-light text-3xl text-[#0f766e] tabular-nums">
                {loading ? '—' : stats.total.toLocaleString('en-GB')}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-[11px] text-[#64748b]">Active days</dt>
              <dd className="font-display font-light text-3xl text-[#1d4ed8] tabular-nums">
                {loading ? '—' : stats.active.toLocaleString('en-GB')}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-[11px] text-[#64748b]">Longest streak</dt>
              <dd className="font-display font-light text-3xl text-[#0f172a] tabular-nums">
                {loading ? '—' : `${stats.longest}d`}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="font-mono text-[11px] text-[#64748b]">Busiest day</dt>
              <dd className="font-display font-light text-2xl sm:text-3xl text-[#b45309] tabular-nums">
                {loading
                  ? '—'
                  : stats.peak
                    ? `${stats.peak.count} · ${fmtShort.format(toDate(stats.peak.date))}`
                    : '0'}
              </dd>
            </div>
          </dl>

          {loading ? (
            <div className="h-[156px] rounded-xl bg-[#fafafa] border border-black/10 flex items-center justify-center font-mono text-xs text-[#666666]">
              Loading live GitHub contributions for @{PROFILE.githubUsername}...
            </div>
          ) : error ? (
            <div className="h-[140px] rounded-xl bg-[#fafafa] border border-black/12 flex flex-col items-center justify-center gap-3 px-4 text-center">
              <p className="text-sm text-[#4a4a4a]">{error}</p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-black border-b border-black/40 pb-0.5 hover:opacity-70"
              >
                View profile on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[680px] space-y-2">
                <div className="pl-9 relative h-4">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.col}`}
                      style={{ left: `${(m.col / weeks.length) * 100}%` }}
                      className="absolute top-0 font-mono text-[10px] text-[#666666]"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 items-stretch">
                  <div className="w-7 shrink-0 flex flex-col justify-between py-[2px] font-mono text-[10px] text-[#666666]">
                    <span className="h-3 leading-3 opacity-0">Sun</span>
                    <span className="h-3 leading-3">Mon</span>
                    <span className="h-3 leading-3 opacity-0">Tue</span>
                    <span className="h-3 leading-3">Wed</span>
                    <span className="h-3 leading-3 opacity-0">Thu</span>
                    <span className="h-3 leading-3">Fri</span>
                    <span className="h-3 leading-3 opacity-0">Sat</span>
                  </div>

                  <div
                    role="grid"
                    aria-label={`GitHub contributions for ${PROFILE.githubUsername}`}
                    className="flex-1 grid gap-[4px]"
                    style={{
                      gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="grid grid-rows-7 gap-[4px]">
                        {week.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              onMouseEnter={() => setActiveDay(day)}
                              onFocus={() => setActiveDay(day)}
                              onMouseLeave={() => setActiveDay(null)}
                              aria-label={`${plural(day.count, 'contribution')} on ${fmtLong.format(toDate(day.date))}`}
                              style={{ backgroundColor: LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0] }}
                              className="aspect-square w-full rounded-[3px] border border-black/6 transition-transform duration-150 hover:scale-125 focus-visible:scale-125 focus-visible:outline-1 focus-visible:outline-black"
                            />
                          ) : (
                            <span key={`empty-${wIdx}-${dIdx}`} className="aspect-square w-full" />
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="font-mono text-xs text-[#3a3a3a] min-h-[1.25rem]">
              {activeDay
                ? `${plural(activeDay.count, 'contribution')} on ${fmtLong.format(toDate(activeDay.date))}`
                : 'Hover or focus a day to inspect it.'}
            </p>

            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#666666]">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                  className="w-3 h-3 rounded-[2px] border border-black/10"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
