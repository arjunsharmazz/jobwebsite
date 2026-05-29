import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Lock, Database, Info } from 'lucide-react';

export function PrivacyPage() {
  const sections = [
    {
      title: '1. Information We Collect',
      desc: 'We collect information you provide directly to us when creating a profile, uploading resumes, applying to jobs, or communicating with employers. This includes email address, full name, phone number, and professional experiences.',
      icon: <Database size={16} className="text-brand-600" />
    },
    {
      title: '2. How We Process Data',
      desc: 'We use the collected information to recommend matching jobs, enable recruiters to view candidate profile ATS scores, schedule interview pipelines, and secure account credentials.',
      icon: <Eye size={16} className="text-cyan-500" />
    },
    {
      title: '3. Data Retention and Safety',
      desc: 'Your application logs and details are retained until you explicitly close or request deletion of your account. All resumes and user files are stored securely with standard encryption policies.',
      icon: <Lock size={16} className="text-purple-600" />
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
        <Badge tone="brand" className="px-2.5 py-0.5 text-[10px] font-bold">PLATFORM GUIDELINES</Badge>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl flex items-center gap-2">
          <ShieldCheck size={26} className="text-brand-600" /> Privacy Policy
        </h1>
        <p className="text-xs text-slate-450 font-semibold">Last updated: May 30, 2026</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <Card className="p-6 md:p-8 space-y-6">
          <p className="text-xs leading-relaxed text-slate-500 font-medium">
            At JobPortal Pro, we respect your privacy and are committed to protecting it. This Privacy Policy explains our policies regarding the collection, use, and disclosure of information when you access or use our hiring platform.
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
              <Info size={16} className="text-brand-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-900">Your Data Control</div>
                <p className="text-[10px] text-slate-650 leading-relaxed font-semibold">
                  You have full rights to request exports of your application logs or request full workspace deletion. Contact our privacy agent at privacy@jobportalpro.com for details.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
