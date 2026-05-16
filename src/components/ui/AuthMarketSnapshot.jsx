import { Link } from 'react-router-dom';
import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';
import { MOCK_COMPANIES, MOCK_JOBS } from '../../data/mockPortalData.js';

export function AuthMarketSnapshot() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wide text-brand-800/50">
          Demo snapshot
        </div>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-950">
          {MOCK_JOBS.length}+ roles
        </p>
        <p className="mt-1 text-sm leading-relaxed text-brand-900/60">
          {MOCK_COMPANIES.length} companies hiring — same lists as the Jobs page
          (dummy data for UI).
        </p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="sticky top-0 z-10 border-b border-brand-100 bg-brand-50/90 px-4 py-2.5 text-xs font-semibold text-brand-900/75">
          Companies ({MOCK_COMPANIES.length})
        </div>
        <ul className="max-h-[min(280px,40vh)] divide-y divide-brand-100/80 overflow-y-auto overscroll-contain">
          {MOCK_COMPANIES.map((c) => (
            <li key={c.id}>
              <Link
                to={`/jobs?q=${encodeURIComponent(c.name)}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition hover:bg-brand-50/80"
              >
                <span className="min-w-0 font-medium text-brand-950">
                  <span className="block truncate">{c.name}</span>
                  <span className="block truncate text-xs font-normal text-brand-800/55">
                    {c.industry} · {c.hq}
                  </span>
                </span>
                <Badge tone="brand">{c.openRoles} open</Badge>
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="sticky top-0 z-10 border-b border-brand-100 bg-brand-50/90 px-4 py-2.5 text-xs font-semibold text-brand-900/75">
          Jobs ({MOCK_JOBS.length})
        </div>
        <ul className="max-h-[min(280px,40vh)] divide-y divide-brand-100/80 overflow-y-auto overscroll-contain">
          {MOCK_JOBS.map((j) => (
            <li key={j.id}>
              <Link
                to={`/jobs/${j.slug}`}
                className="block px-4 py-2.5 text-sm transition hover:bg-brand-50/80"
              >
                <span className="font-medium text-brand-950">{j.title}</span>
                <span className="mt-0.5 block text-xs text-brand-800/55">
                  {j.company} · {j.location}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <Link
        to="/jobs"
        className="inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800"
      >
        Open jobs page →
      </Link>
    </div>
  );
}
