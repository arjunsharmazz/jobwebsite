import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { MOCK_COMPANIES, MOCK_JOBS } from '../../data/mockPortalData.js';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Briefcase,
  MapPin,
  Calendar,
  Sparkles,
  DollarSign,
  TrendingUp,
  Tag,
  ArrowRight,
  Filter,
  X as XIcon
} from 'lucide-react';

export function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [q, setQ] = useState(initialQ);
  const [debounced, setDebounced] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [selectedExp, setSelectedExp] = useState(null);
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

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
    if (selectedExp) {
      list = list.filter((j) => j.exp.includes(selectedExp));
    }
    if (selectedEmp) {
      list = list.filter((j) => j.employment.toLowerCase() === selectedEmp.toLowerCase());
    }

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
  }, [debounced, remoteOnly, featuredOnly, selectedExp, selectedEmp]);

  return (
    <div className="space-y-8">
      {/* Glow card search section */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[32px] border border-white bg-white/70 backdrop-blur-md p-6 shadow-soft"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Briefcase size={20} className="text-brand-600" />
              Find your next role
            </div>
            <div className="text-xs text-slate-400 font-medium">
              {MOCK_JOBS.length} demo positions across {MOCK_COMPANIES.length} organizations. Find matching roles instantly.
            </div>
          </div>

          <form
            className="flex w-full gap-2 md:max-w-md relative"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              setSearchParams(s ? { q: s } : {});
            }}
          >
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tech stack, roles, companies…"
                className="pl-10 py-2.5 bg-slate-50 border-slate-200/80 rounded-2xl w-full"
              />
            </div>
            <Button type="submit" variant="glow" className="px-5 font-bold rounded-2xl shrink-0">
              Search
            </Button>
          </form>
        </div>

        <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100/60 pt-3 sm:pt-4">
          {/* Mobile filter toggle */}
          <button
            type="button"
            onClick={() => setShowMobileFilters((v) => !v)}
            className="lg:hidden rounded-full px-4 py-1.5 text-xs font-bold ring-1 ring-slate-200 bg-white text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Filter size={12} />
            Filters
            {(selectedExp || selectedEmp) && (
              <span className="h-4 w-4 rounded-full bg-brand-600 text-white text-[9px] font-bold grid place-items-center">
                {(selectedExp ? 1 : 0) + (selectedEmp ? 1 : 0)}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setRemoteOnly((v) => !v)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ring-1 transition-all duration-200 cursor-pointer ${
              remoteOnly
                ? 'bg-brand-600 text-white ring-brand-600 shadow-sm'
                : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            Remote Only
          </button>
          <button
            type="button"
            onClick={() => setFeaturedOnly((v) => !v)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ring-1 transition-all duration-200 cursor-pointer ${
              featuredOnly
                ? 'bg-cyan-500 text-white ring-cyan-500 shadow-sm'
                : 'bg-white text-slate-600 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            Featured roles
          </button>
          {(remoteOnly || featuredOnly || selectedExp || selectedEmp || q) && (
            <button
              onClick={() => {
                setQ('');
                setRemoteOnly(false);
                setFeaturedOnly(false);
                setSelectedExp(null);
                setSelectedEmp(null);
                setSearchParams({});
              }}
              className="text-xs font-bold text-red-500 hover:text-red-600 cursor-pointer ml-2"
            >
              Reset Filters
            </button>
          )}
          <div className="ml-auto text-xs font-bold text-slate-400">
            {jobs.length} results
          </div>
        </div>
      </motion.div>

      {/* Main column layout */}
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Desktop sidebar - always visible on lg+ */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block space-y-4"
        >
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Sidebar Filters</span>
              <SlidersHorizontal size={14} className="text-slate-400" />
            </div>

            {/* Experience widget */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700">Experience Profile</label>
              <div className="grid grid-cols-2 gap-2">
                {['0-1', '1-3', '3-5', '5+'].map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setSelectedExp(selectedExp === x ? null : x)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                      selectedExp === x
                        ? 'bg-brand-50 border-brand-300 text-brand-700 font-extrabold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {x} yrs
                  </button>
                ))}
              </div>
            </div>

            {/* Employment type widget */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700">Employment Type</label>
              <div className="flex flex-col gap-2">
                {['Full-time', 'Part-time', 'Internship', 'Contract'].map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setSelectedEmp(selectedEmp === x ? null : x)}
                    className={`text-left rounded-xl px-3.5 py-2 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                      selectedEmp === x
                        ? 'bg-brand-50 border-brand-300 text-brand-700 font-extrabold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <Card className="p-4 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Filters</span>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                  >
                    <XIcon size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700">Experience</label>
                  <div className="grid grid-cols-4 gap-2">
                    {['0-1', '1-3', '3-5', '5+'].map((x) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => setSelectedExp(selectedExp === x ? null : x)}
                        className={`rounded-xl px-2 py-2 text-xs font-bold border transition-all duration-200 cursor-pointer text-center ${
                          selectedExp === x
                            ? 'bg-brand-50 border-brand-300 text-brand-700'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {x}y
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700">Employment</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Full-time', 'Part-time', 'Internship', 'Contract'].map((x) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => setSelectedEmp(selectedEmp === x ? null : x)}
                        className={`text-center rounded-xl px-2 py-2 text-xs font-bold border transition-all duration-200 cursor-pointer ${
                          selectedEmp === x
                            ? 'bg-brand-50 border-brand-300 text-brand-700'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Jobs List */}
        <div className="space-y-4">
          <motion.div
            layout
            className="grid gap-4 grid-cols-1 sm:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {jobs.map((j) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  key={j.id}
                >
                  <Card hoverEffect={true} className="p-6 h-full flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-900 leading-snug truncate">
                            {j.title}
                          </h3>
                          <div className="mt-1 text-xs text-slate-500 font-medium flex items-center gap-1.5">
                            <span className="font-bold text-brand-700">{j.company}</span>
                            <span>•</span>
                            <span className="flex items-center gap-0.5"><MapPin size={12} /> {j.location}</span>
                          </div>
                        </div>
                        {j.featured && (
                          <Badge tone="brand" className="px-2 py-0.5 text-[9px] flex items-center gap-0.5 font-bold shrink-0">
                            <Sparkles size={8} className="fill-brand-200" /> Featured
                          </Badge>
                        )}
                      </div>

                      {/* Info Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <Badge className="bg-slate-100 text-slate-600 border-none text-[10px] font-bold">
                          {j.exp}
                        </Badge>
                        <Badge className="bg-slate-100 text-slate-600 border-none text-[10px] font-bold">
                          {j.salary}
                        </Badge>
                        <Badge className="bg-slate-100 text-slate-600 border-none text-[10px] font-bold">
                          {j.employment}
                        </Badge>
                      </div>

                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-1 pt-2">
                        {j.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg bg-brand-50/50 border border-brand-100/50 px-2.5 py-0.5 text-[10px] font-bold text-brand-700 flex items-center gap-0.5"
                          >
                            <Tag size={8} />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-50 pt-4">
                      <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                        <Calendar size={12} /> Posted {j.postedDaysAgo}d ago
                      </div>
                      <Link
                        to={`/jobs/${j.slug}`}
                        className="shrink-0 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-bold shadow-xs transition-colors flex items-center gap-1 group"
                      >
                        Details <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {jobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12"
            >
              <Card className="p-10 text-center space-y-3 max-w-md mx-auto">
                <div className="text-sm font-bold text-slate-800">No matching positions found</div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Try clearing your filter preferences or modifying your search terms to explore more careers.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="rounded-xl px-4 text-xs font-bold"
                  onClick={() => {
                    setQ('');
                    setRemoteOnly(false);
                    setFeaturedOnly(false);
                    setSelectedExp(null);
                    setSelectedEmp(null);
                    setSearchParams({});
                  }}
                >
                  Clear all filters
                </Button>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
