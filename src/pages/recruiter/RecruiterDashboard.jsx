import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { motion } from 'framer-motion';
import {
  Building,
  Users,
  Sparkles,
  Award,
  Plus,
  TrendingUp,
  UserCheck,
  Briefcase,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export function RecruiterDashboard() {
  const stats = [
    { k: 'Active Openings', v: '6 positions', icon: <Briefcase size={16} className="text-brand-600" /> },
    { k: 'Applied Candidates', v: '82 applicants', icon: <Users size={16} className="text-cyan-500" /> },
    { k: 'Interviewing', v: '14 profiles', icon: <UserCheck size={16} className="text-purple-600" /> },
    { k: 'Hired rate', v: '94%', icon: <Sparkles size={16} className="text-amber-500" /> },
  ];

  const jobs = [
    { title: 'Frontend Engineer (React)', applicants: '34', active: true },
    { title: 'Product Designer', applicants: '19', active: true },
    { title: 'Node.js Backend Developer', applicants: '22', active: true },
  ];

  const applications = [
    { name: 'Ayush Goel', role: 'Frontend Engineer', score: '95', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&q=80&auto=format&fit=crop&facepad=2' },
    { name: 'Tisha Roy', role: 'Product Designer', score: '89', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&q=80&auto=format&fit=crop&facepad=2' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Welcome header */}
      <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 sm:pb-5">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl bg-linear-to-tr from-brand-600 to-cyan-500 text-white grid place-items-center font-bold shadow-lg shadow-brand-500/10">
            <Building size={24} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workspace Dashboard</div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Welcome back, Employer!
            </h1>
          </div>
        </div>
        <Button variant="glow" size="md" className="rounded-xl font-bold flex items-center gap-1.5 self-start md:self-center text-sm">
          <Plus size={16} /> Post Job
        </Button>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((x, idx) => (
          <motion.div
            key={x.k}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card hoverEffect={true} className="p-5 flex justify-between items-center">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{x.k}</div>
                <div className="text-xl font-extrabold text-slate-900">{x.v}</div>
              </div>
              <div className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs">
                {x.icon}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Grid panels */}
      <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          {/* Active Job Openings list */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Active Job Positions</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Listing careers actively accepting profiles.</p>
              </div>
              <Briefcase size={16} className="text-slate-400" />
            </div>

            <div className="space-y-3">
              {jobs.map((j) => (
                <div key={j.title} className="p-4 rounded-2xl border border-slate-200/80 hover:border-brand-200 hover:bg-slate-50/50 transition-all flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{j.title}</div>
                    <div className="text-[10px] text-slate-400 font-semibold mt-1">{j.applicants} Active Applications</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="success" className="px-2 py-0.5 text-[9px] font-bold">LIVE</Badge>
                    <ChevronRight size={14} className="text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Candidate Applications */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Recent Candidate Applications</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Profiles needing review and shortlisting approval.</p>
              </div>
              <Users size={16} className="text-slate-400" />
            </div>

            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.name} className="flex gap-3 items-center justify-between p-3.5 rounded-2xl border border-slate-250 bg-white/70">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.avatar}
                      alt={app.name}
                      width={48}
                      height={48}
                      className="h-10 w-10 rounded-xl object-cover ring-2 ring-white"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{app.name}</div>
                      <div className="text-[10px] text-slate-400 font-semibold mt-0.5">Applied for {app.role}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100/50">
                        {app.score}% Match
                      </div>
                    </div>
                    <Button type="button" variant="secondary" className="px-3 py-1.5 text-[10px] rounded-lg">
                      Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* SVG Applications over time */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Application Velocity</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Application flow tracking over past weeks.</p>
              </div>
              <TrendingUp size={16} className="text-slate-400" />
            </div>

            <div className="relative pt-4 h-24 w-full">
              <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="recGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.00"/>
                  </linearGradient>
                </defs>
                <path
                  d="M0,90 Q100,20 200,70 T400,30 L500,40 L500,100 L0,100 Z"
                  fill="url(#recGrad)"
                />
                <path
                  d="M0,90 Q100,20 200,70 T400,30 L500,40"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
