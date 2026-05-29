import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { motion } from 'framer-motion';
import {
  User,
  Sparkles,
  TrendingUp,
  Bookmark,
  FileText,
  Calendar,
  ChevronRight,
  UploadCloud,
  CheckCircle,
  Briefcase,
  AlertCircle
} from 'lucide-react';

export function CandidateDashboard() {
  const stats = [
    { k: 'Profile strength', v: '78%', icon: <Sparkles size={16} className="text-amber-500" /> },
    { k: 'Active applications', v: '3', icon: <Briefcase size={16} className="text-brand-600" /> },
    { k: 'Saved positions', v: '6', icon: <Bookmark size={16} className="text-cyan-500" /> },
    { k: 'Search appearance', v: '48 views', icon: <TrendingUp size={16} className="text-purple-600" /> },
  ];

  const timeline = [
    { status: 'Interview Scheduled', role: 'Frontend Engineer (React)', company: 'Bluewave Tech', date: 'June 2, 2026', tone: 'brand' },
    { status: 'Applied', role: 'Product Designer', company: 'AsterWorks', date: 'May 28, 2026', tone: 'slate' },
    { status: 'Resume Viewed', role: 'Node.js Backend Developer', company: 'Nimbus Systems', date: 'May 27, 2026', tone: 'success' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Welcome Board */}
      <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 sm:pb-5">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl sm:rounded-2xl bg-linear-to-tr from-brand-600 to-cyan-500 text-white grid place-items-center font-bold shadow-lg shadow-brand-500/10">
            <User size={24} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Workspace Dashboard</div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
              Welcome back, Candidate!
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge tone="success" className="px-3 py-1 font-bold text-xs">ACTV-USER</Badge>
          <Badge className="bg-slate-100 border-none font-bold text-xs text-slate-600">ID: candidate-91</Badge>
        </div>
      </div>

      {/* Stats Deck */}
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

      {/* Grid Content */}
      <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          {/* Tracking Timeline */}
          <Card className="p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Application Pipeline Status</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Real-time status updates of active pipelines.</p>
              </div>
              <Calendar size={16} className="text-slate-400" />
            </div>

            <div className="space-y-5">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start relative">
                  {idx < timeline.length - 1 && (
                    <div className="absolute left-[15px] top-[30px] bottom-[-20px] w-0.5 bg-slate-100" />
                  )}
                  <div className={`h-8 w-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    item.tone === 'brand' ? 'border-brand-500 bg-brand-50 text-brand-600' :
                    item.tone === 'success' ? 'border-emerald-500 bg-emerald-50 text-emerald-600' :
                    'border-slate-300 bg-slate-50 text-slate-600'
                  }`}>
                    {item.tone === 'brand' ? <Sparkles size={12} /> :
                     item.tone === 'success' ? <CheckCircle size={12} /> :
                     <FileText size={12} />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-slate-900">{item.role}</div>
                      <Badge tone={item.tone === 'brand' ? 'brand' : item.tone === 'success' ? 'success' : 'slate'} className="px-2 py-0.5 text-[9px] font-bold uppercase">
                        {item.status}
                      </Badge>
                    </div>
                    <div className="text-[11px] text-slate-500 font-semibold">{item.company} • {item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* SVG Mock Chart View Appearances */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Profile Analytics</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">Search appearances trend in the past 7 days.</p>
              </div>
              <TrendingUp size={16} className="text-slate-400" />
            </div>

            {/* Premium custom SVG chart */}
            <div className="relative pt-4 h-32 w-full">
              <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.00"/>
                  </linearGradient>
                </defs>
                <path
                  d="M0,80 Q75,30 150,60 T300,20 T450,40 L500,50 L500,100 L0,100 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M0,80 Q75,30 150,60 T300,20 T450,40 L500,50"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Dots */}
                <circle cx="75" cy="45" r="4.5" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
                <circle cx="225" cy="40" r="4.5" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
                <circle cx="375" cy="30" r="4.5" fill="#3b82f6" stroke="white" strokeWidth="1.5" />
              </svg>
              <div className="flex justify-between text-[9px] font-bold text-slate-400 mt-2 px-1">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Resume Upload deck */}
          <Card className="p-6 space-y-4">
            <div className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-400">Professional Assets</div>
            <div className="border-2 border-dashed border-slate-200/80 rounded-2xl p-6 text-center hover:border-brand-400 hover:bg-slate-50/50 transition-all duration-300 cursor-pointer">
              <UploadCloud size={32} className="mx-auto text-slate-400 mb-2" />
              <div className="text-xs font-bold text-slate-900">Upload PDF Resume</div>
              <div className="text-[10px] text-slate-400 mt-1">Accepts DOC, PDF files up to 5MB</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex gap-2">
              <FileText size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-slate-800">Resume_Candidate_2026.pdf</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Parsed index: 89 score • Live ATS</div>
              </div>
            </div>
          </Card>

          {/* Alert widget */}
          <Card className="p-5 border border-amber-100 bg-amber-50/15 backdrop-blur-md flex gap-2.5">
            <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-900">Profile completion required</div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Your account is 78% complete. Add your academic profile to unlock recommendation matching features.
              </p>
              <Button type="button" variant="secondary" className="px-3 py-1.5 text-[10px] rounded-lg mt-2 bg-white">
                Complete now
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
