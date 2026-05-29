import { Link } from 'react-router-dom';
import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';
import { MOCK_COMPANIES, MOCK_JOBS } from '../../data/mockPortalData.js';
import { Sparkles, Building, Briefcase, ChevronRight } from 'lucide-react';

export function AuthMarketSnapshot() {
  return (
    <div className="space-y-5">
      <div>
        <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
          <Sparkles size={12} className="text-brand-600 fill-brand-200" /> Demo Snapshot
        </div>
        <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
          {MOCK_JOBS.length}+ Active Careers
        </p>
        <p className="mt-1 text-xs text-slate-500 font-semibold leading-relaxed">
          Explore organizations hiring in design, engineering, products, and analytics.
        </p>
      </div>

      <Card className="overflow-hidden p-0 border border-slate-200">
        <div className="sticky top-0 z-10 border-b border-slate-150 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 flex items-center gap-1.5">
          <Building size={14} className="text-slate-400" /> Companies ({MOCK_COMPANIES.length})
        </div>
        <ul className="max-h-[160px] divide-y divide-slate-100 overflow-y-auto custom-scrollbar">
          {MOCK_COMPANIES.slice(0, 8).map((c) => (
            <li key={c.id}>
              <Link
                to={`/jobs?q=${encodeURIComponent(c.name)}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs font-semibold text-slate-750 transition hover:bg-slate-50"
              >
                <span className="min-w-0">
                  <span className="block truncate font-bold text-slate-800">{c.name}</span>
                  <span className="block truncate text-[10px] text-slate-400 font-medium">
                    {c.industry} · {c.hq}
                  </span>
                </span>
                <Badge tone="brand" className="px-2 py-0.5 text-[9px] font-bold">{c.openRoles} roles</Badge>
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="overflow-hidden p-0 border border-slate-200">
        <div className="sticky top-0 z-10 border-b border-slate-150 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 flex items-center gap-1.5">
          <Briefcase size={14} className="text-slate-400" /> Live Jobs ({MOCK_JOBS.length})
        </div>
        <ul className="max-h-[160px] divide-y divide-slate-100 overflow-y-auto custom-scrollbar">
          {MOCK_JOBS.slice(0, 8).map((j) => (
            <li key={j.id}>
              <Link
                to={`/jobs/${j.slug}`}
                className="block px-4 py-2.5 text-xs font-semibold transition hover:bg-slate-50"
              >
                <span className="font-bold text-slate-800">{j.title}</span>
                <span className="mt-0.5 block text-[10px] text-slate-400 font-medium">
                  {j.company} · {j.location}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Card>

      <Link
        to="/jobs"
        className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-850 cursor-pointer"
      >
        Open full listings <ChevronRight size={14} />
      </Link>
    </div>
  );
}
