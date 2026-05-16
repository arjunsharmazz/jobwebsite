import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { MOCK_COMPANIES, MOCK_JOBS } from '../../data/mockPortalData.js';

export function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [debounced, setDebounced] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);

  useEffect(() => {
    setQ(initialQ);
  }, [initialQ]);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);

  const jobs = useMemo(() => {
    let list = [...MOCK_JOBS];
    if (remoteOnly) list = list.filter((j) => j.remote || j.location === 'Remote');
    if (featuredOnly) list = list.filter((j) => j.featured);

    if (!debounced) return list;
    const s = debounced.toLowerCase();
    return list.filter(
      (j) =>
        j.title.toLowerCase().includes(s) ||
        j.company.toLowerCase().includes(s) ||
        j.location.toLowerCase().includes(s) ||
        j.employment.toLowerCase().includes(s) ||
        j.tags.some((t) => t.toLowerCase().includes(s)),
    );
  }, [debounced, remoteOnly, featuredOnly]);

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-brand-100/90 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-lg font-bold">Find jobs</div>
            <div className="text-sm text-brand-900/60">
              {MOCK_JOBS.length} demo openings across {MOCK_COMPANIES.length} companies — search by skill,
              company, title, or location.
            </div>
          </div>

          <form
            className="flex w-full gap-2 md:max-w-xl"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              setSearchParams(s ? { q: s } : {});
            }}
          >
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="React, Bluewave, Remote, Internship…"
              className="py-2.5"
            />
            <Button type="submit" className="px-5">
              Search
            </Button>
          </form>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRemoteOnly((v) => !v)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-colors ${
              remoteOnly
                ? 'bg-brand-600 text-white ring-brand-600'
                : 'bg-white text-brand-900/75 ring-brand-200 hover:bg-brand-50'
            }`}
          >
            Remote
          </button>
          <button
            type="button"
            onClick={() => setFeaturedOnly((v) => !v)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition-colors ${
              featuredOnly
                ? 'bg-brand-800 text-white ring-brand-800'
                : 'bg-white text-brand-900/75 ring-brand-200 hover:bg-brand-50'
            }`}
          >
            Featured
          </button>
          <div className="ml-auto text-xs text-brand-800/50">
            {jobs.length} of {MOCK_JOBS.length} results
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <Card className="h-fit p-5">
          <div className="text-sm font-semibold">Filters</div>
          <div className="mt-3 space-y-3 text-sm text-brand-900/75">
            <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-3">
              <div className="text-xs font-semibold text-brand-900/70">
                Experience
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {['0-1', '1-3', '3-5', '5+'].map((x) => (
                  <button
                    key={x}
                    type="button"
                    className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-brand-900/80 ring-1 ring-brand-200/90 hover:bg-brand-50"
                  >
                    {x} yrs
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-3">
              <div className="text-xs font-semibold text-brand-900/70">
                Employment type
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Full-time', 'Part-time', 'Internship', 'Contract'].map((x) => (
                  <button
                    key={x}
                    type="button"
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-900/80 ring-1 ring-brand-200/90 hover:bg-brand-50"
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map((j) => (
            <Card
              key={j.id}
              className="group p-5 transition-shadow hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold group-hover:text-brand-700">
                    {j.title}
                  </div>
                  <div className="mt-1 text-sm text-brand-900/60">
                    {j.company} · {j.location}
                  </div>
                </div>
                {j.featured ? <Badge tone="brand">Featured</Badge> : null}
              </div>

              <div className="mt-3 flex flex-wrap gap-2 text-xs text-brand-900/60">
                <Badge>{j.exp}</Badge>
                <Badge>{j.salary}</Badge>
                <Badge>{j.employment}</Badge>
                {j.remote || j.location === 'Remote' ? (
                  <Badge tone="success">Remote</Badge>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {j.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-900/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-2">
                <div className="text-xs text-brand-800/50">
                  Updated {j.postedDaysAgo}d ago
                </div>
                <Link
                  to={`/jobs/${j.slug}`}
                  className="shrink-0 rounded-xl bg-brand-700 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                >
                  View details
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {jobs.length === 0 ? (
        <Card className="p-6 text-center text-sm text-brand-900/60">
          No jobs match your filters.{' '}
          <button
            type="button"
            className="font-semibold text-brand-700 hover:underline"
            onClick={() => {
              setQ('');
              setRemoteOnly(false);
              setFeaturedOnly(false);
              setSearchParams({});
            }}
          >
            Clear filters
          </button>
        </Card>
      ) : null}
    </div>
  );
}
