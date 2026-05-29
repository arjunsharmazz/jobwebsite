import { Link, useNavigate, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { SectionHeading } from '../../components/ui/SectionHeading.jsx';
import { getCompanyById, getJobBySlug } from '../../data/mockPortalData.js';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Sparkles,
  DollarSign,
  Building,
  Users,
  Compass,
  CheckCircle,
  Lock,
  Bookmark,
  Calendar
} from 'lucide-react';

export function JobDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const job = slug ? getJobBySlug(slug) : null;
  const company = job ? getCompanyById(job.companyId) : null;

  if (!job) {
    return (
      <div className="space-y-4 max-w-lg mx-auto py-12">
        <Card className="p-8 text-center space-y-4">
          <div className="text-lg font-bold text-slate-900">Job position not found</div>
          <p className="text-xs text-slate-500 leading-relaxed">
            This listing is not in the demo database, or the link has expired.
          </p>
          <Button type="button" variant="primary" className="rounded-xl font-bold" onClick={() => navigate('/jobs')}>
            Back to job listings
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Back button and page header */}
      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 sm:pb-5">
        <div className="space-y-1">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Compass size={12} className="text-slate-400" /> Career Hub / Position Details
          </div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight sm:text-2xl md:text-3xl">
            {job.title}
          </h1>
          <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
            <span className="font-bold text-brand-700">{job.company}</span>
            {company ? (
              <>
                <span>•</span>
                <span>{company.industry}</span>
                <span>•</span>
                <span>HQ {company.hq}</span>
              </>
            ) : null}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
            {job.featured ? (
              <Badge tone="brand" className="px-2.5 py-0.5 text-[10px] flex items-center gap-0.5 font-bold">
                <Sparkles size={8} className="fill-brand-200" /> Featured role
              </Badge>
            ) : null}
            {job.remote || job.location === 'Remote' ? (
              <Badge tone="success" className="px-2.5 py-0.5 text-[10px] font-bold">Remote</Badge>
            ) : (
              <Badge className="px-2.5 py-0.5 text-[10px] bg-slate-100 border-none text-slate-600 font-bold">{job.location}</Badge>
            )}
            <Badge className="px-2.5 py-0.5 text-[10px] bg-slate-100 border-none text-slate-600 font-bold">{job.employment}</Badge>
          </div>
        </div>
        <Link
          to="/jobs"
          className="shrink-0 self-start sm:self-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 shadow-xs transition-colors"
        >
          <ArrowLeft size={14} /> Back to list
        </Link>
      </div>

      {/* Details Columns */}
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1fr_360px]">
        {/* Main JD details panel */}
        <div className="space-y-6">
          <Card className="p-6 md:p-8 space-y-6">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <SectionHeading
                title="Job Description"
                subtitle="Explore roles, primary responsibilities and qualifications required."
              />
            </div>
            
            <div className="space-y-4 text-xs leading-relaxed text-slate-600 font-medium">
              <p>
                {job.company} is hiring a skilled <strong className="font-semibold text-slate-900">{job.title}</strong> to
                strengthen their {company?.industry?.toLowerCase() ?? 'core'} roadmap. In this role, you will collaborate with
                cross-functional partners, ship high-quality features, and help raise the quality bar for customers globally.
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="font-bold text-slate-800 text-sm">Key Responsibilities:</div>
                <ul className="list-disc space-y-2 pl-5 text-slate-600">
                  <li>Own end-to-end delivery for key initiatives aligned to engineering goals.</li>
                  <li>Partner closely with product management, design, and developer relations teams.</li>
                  <li>Participate in design docs, code reviews, and maintaining operational excellence.</li>
                  <li>Bring strong, practical fundamentals across core skills: {job.tags.join(', ')}.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="font-bold text-slate-800 text-xs uppercase tracking-wider text-slate-400">Highlighted Stack & Skills</div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {job.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg bg-brand-50 border border-brand-100/50 px-3 py-1 text-xs font-bold text-brand-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar panels */}
        <div className="space-y-6">
          {/* Action deck */}
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Target Stipend / Compensation</div>
                <div className="mt-1 text-lg font-extrabold text-slate-900 flex items-center gap-0.5">
                  <DollarSign size={18} className="text-slate-800" />
                  {job.salary}
                </div>
              </div>
              {job.featured && (
                <Badge tone="brand" className="px-2 py-0.5 text-[9px] font-bold">Actively Hiring</Badge>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Min Experience</div>
                <div className="font-bold text-xs text-slate-850">{job.exp}</div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Location</div>
                <div className="font-bold text-xs text-slate-850 truncate">{job.location}</div>
              </div>
            </div>

            {/* About Company deck */}
            {company && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 space-y-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Building size={12} /> Company Profile
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-900">{company.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {company.industry} • {company.size} employees
                  </div>
                </div>
                <div className="text-[10px] font-bold text-brand-700 bg-brand-50 border border-brand-100/50 rounded-lg px-2.5 py-1 w-fit">
                  {company.openRoles} Open Positions
                </div>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <Button
                type="button"
                variant="glow"
                className="w-full font-bold flex items-center justify-center gap-1.5 rounded-xl"
                onClick={() => navigate('/login')}
              >
                <Lock size={14} /> Login to Apply
              </Button>
              <Button type="button" variant="secondary" className="w-full font-bold flex items-center justify-center gap-1.5 rounded-xl">
                <Bookmark size={14} /> Bookmark Position
              </Button>
            </div>
          </Card>

          {/* Pro tip card */}
          <Card className="p-5 border border-brand-100 bg-brand-50/20 backdrop-blur-md">
            <div className="flex gap-2">
              <div className="p-1 rounded-lg bg-brand-100 text-brand-700 shrink-0 h-fit">
                <Sparkles size={14} className="fill-brand-200" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-900">Application tip</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Complete your profile to increase ATS matching scores and stand out to the recruiting managers.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
