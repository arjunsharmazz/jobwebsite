import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Users,
  Sparkles,
  Briefcase,
  AlertTriangle,
  Activity,
  CheckCircle,
  XCircle,
  Database,
  ArrowUpRight
} from 'lucide-react';

export function AdminDashboard() {
  const stats = [
    { k: 'Total Platform Users', v: '1,490', icon: <Users size={16} className="text-brand-600" /> },
    { k: 'Active Job Listings', v: '210', icon: <Briefcase size={16} className="text-cyan-500" /> },
    { k: 'Pending Approvals', v: '4 jobs', icon: <AlertTriangle size={16} className="text-amber-500" /> },
    { k: 'API Health Score', v: '99.9%', icon: <Activity size={16} className="text-emerald-500" /> },
  ];

  const pendingApprovals = [
    { title: 'Senior ML Engineer', company: 'Catalyst AI', date: 'Just now' },
    { title: 'Product Manager', company: 'BrightPixel Media', date: '2 hours ago' },
  ];

  const systemMetrics = [
    { name: 'Gateway Response', value: '45ms', status: 'optimal' },
    { name: 'DB Connection Load', value: '18%', status: 'optimal' },
    { name: 'Redis Cache Hit', value: '94.2%', status: 'optimal' },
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
          <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl bg-linear-to-tr from-slate-900 to-slate-800 text-white grid place-items-center font-bold shadow-lg">
            <ShieldCheck size={24} className="text-cyan-400" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workspace Dashboard</div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Welcome back, System Admin!
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone="brand" className="px-3 py-1 font-bold text-xs">ROOT-ADMIN</Badge>
          <Badge className="bg-slate-150 border-none font-bold text-xs text-slate-700">Cluster: AP-SOUTH-1</Badge>
        </div>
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
      <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          {/* Pending Approvals */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Job Approvals Backlog</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Review job postings requested by recruiter accounts.</p>
              </div>
              <AlertTriangle size={16} className="text-slate-400" />
            </div>

            <div className="space-y-3">
              {pendingApprovals.map((job) => (
                <div key={job.title} className="p-4 rounded-2xl border border-slate-200/80 bg-white/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{job.title}</div>
                    <div className="text-[10px] text-slate-450 font-semibold mt-1">
                      By <span className="text-brand-700 font-bold">{job.company}</span> • Request {job.date}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-xl text-emerald-600 bg-emerald-50 border border-emerald-100/50 hover:bg-emerald-100 transition-all cursor-pointer">
                      <CheckCircle size={14} />
                    </button>
                    <button className="p-2 rounded-xl text-red-600 bg-red-50 border border-red-100/50 hover:bg-red-100 transition-all cursor-pointer">
                      <XCircle size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Gateway & Node Metrics */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Infrastructure Metrics</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Platform latency and active connection metrics.</p>
              </div>
              <Database size={16} className="text-slate-400" />
            </div>

            <div className="space-y-3.5">
              {systemMetrics.map((met) => (
                <div key={met.name} className="flex justify-between items-center text-xs">
                  <div className="font-semibold text-slate-600">{met.name}</div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{met.value}</span>
                    <Badge tone="success" className="px-2 py-0.5 text-[9px] font-bold uppercase">{met.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
