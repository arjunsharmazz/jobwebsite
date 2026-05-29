import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { motion } from 'framer-motion';
import { Scale, Users, CreditCard, ShieldCheck } from 'lucide-react';

export function TermsPage() {
  const sections = [
    {
      title: '1. User Account Rules',
      desc: 'Users must register with verified emails. Recruiter profiles must represent legitimate hiring entities, and candidate profiles must feature genuine resume assets. Abuse or spamming leads to workspace termination.',
      icon: <Users size={16} className="text-brand-600" />
    },
    {
      title: '2. Payment and Subscription Plans',
      desc: 'Platform features like Growth and Enterprise options involve subscriptions billed in INR. Fees are non-refundable unless specified in dedicated account service contracts.',
      icon: <CreditCard size={16} className="text-cyan-500" />
    },
    {
      title: '3. Intellectual Property Rights',
      desc: 'The layout, designs, code utilities, and structural assets of JobPortal Pro are copyrighted properties of our team. User posts and logo assets remain company trademarks.',
      icon: <Scale size={16} className="text-purple-600" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div className="border-b border-slate-100 pb-5 space-y-1">
        <Badge tone="brand" className="px-2.5 py-0.5 text-[10px] font-bold">LEGAL AGREEMENTS</Badge>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl flex items-center gap-2">
          <Scale size={26} className="text-brand-600" /> Terms of Service
        </h1>
        <p className="text-xs text-slate-450 font-semibold">Last updated: May 30, 2026</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <Card className="p-6 md:p-8 space-y-6">
          <p className="text-xs leading-relaxed text-slate-500 font-medium">
            Welcome to JobPortal Pro. By creating a candidate, recruiter, or admin account, you agree to comply with the terms, conditions, and policies specified below.
          </p>

          <div className="space-y-6 pt-2">
            {sections.map((sec) => (
              <div key={sec.title} className="flex gap-3.5 items-start">
                <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-xs">
                  {sec.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-800">{sec.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-500 font-medium">{sec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 border border-brand-100 bg-brand-50/15 backdrop-blur-md space-y-3">
            <div className="flex gap-2">
              <ShieldCheck size={16} className="text-brand-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-900">Compliance Info</div>
                <p className="text-[10px] text-slate-650 leading-relaxed font-semibold">
                  Continued platform utilization implies agreement. If you do not accept these terms, please close your workspace or contact support for queries.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
