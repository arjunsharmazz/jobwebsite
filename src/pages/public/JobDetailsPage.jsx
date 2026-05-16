import { Link, useNavigate, useParams } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { SectionHeading } from '../../components/ui/SectionHeading.jsx';
import { getCompanyById, getJobBySlug } from '../../data/mockPortalData.js';

export function JobDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const job = slug ? getJobBySlug(slug) : null;
  const company = job ? getCompanyById(job.companyId) : null;

  if (!job) {
    return (
      <div className="space-y-4">
        <Card className="p-8 text-center">
          <div className="text-lg font-bold text-brand-950">Job not found</div>
          <p className="mt-2 text-sm text-brand-900/65">
            This listing is not in the demo dataset, or the link is outdated.
          </p>
          <Button type="button" className="mt-5" onClick={() => navigate('/jobs')}>
            Back to jobs
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="text-xs text-brand-800/50">Job details</div>
          <h1 className="mt-1 text-xl font-bold text-brand-950 sm:text-2xl">
            {job.title}
          </h1>
          <p className="mt-1 text-sm text-brand-900/65">
            {job.company}
            {company ? ` · ${company.industry} · ${company.hq}` : ''}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {job.featured ? <Badge tone="brand">Featured</Badge> : null}
            {job.remote || job.location === 'Remote' ? (
              <Badge tone="success">Remote</Badge>
            ) : (
              <Badge>{job.location}</Badge>
            )}
            <Badge>{job.employment}</Badge>
          </div>
        </div>
        <Link
          to="/jobs"
          className="shrink-0 self-start rounded-xl border border-brand-100 bg-white px-3 py-2 text-sm font-semibold text-brand-900 hover:bg-brand-50/70"
        >
          Back
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <SectionHeading
            title="Job description"
            subtitle="Demo copy — replace with API-driven JD."
          />
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-900/65">
            <p>
              {job.company} is hiring a <strong className="font-semibold text-brand-900">{job.title}</strong> to
              strengthen their {company?.industry?.toLowerCase() ?? 'core'} roadmap. You will collaborate with
              cross-functional partners, ship iteratively, and help raise the quality bar for customers.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Own delivery for key initiatives aligned to team goals.</li>
              <li>Partner with product, design, and platform teams.</li>
              <li>Participate in reviews, documentation, and operational excellence.</li>
              <li>Bring strong fundamentals across: {job.tags.join(', ')}.</li>
            </ul>
          </div>

          <div className="mt-6">
            <SectionHeading title="Skills" subtitle="Highlighted skills for this role." />
            <div className="mt-3 flex flex-wrap gap-2">
              {job.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-900/75"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <Card className="h-fit p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs text-brand-800/50">Compensation</div>
              <div className="text-lg font-bold text-brand-950">{job.salary}</div>
            </div>
            {job.featured ? <Badge tone="brand">Actively hiring</Badge> : null}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-brand-100 bg-brand-50/70 p-3">
              <div className="text-xs text-brand-800/50">Experience</div>
              <div className="mt-1 font-semibold text-brand-950">{job.exp}</div>
            </div>
            <div className="rounded-xl border border-brand-100 bg-brand-50/70 p-3">
              <div className="text-xs text-brand-800/50">Location</div>
              <div className="mt-1 font-semibold text-brand-950">{job.location}</div>
            </div>
          </div>

          {company ? (
            <div className="mt-4 rounded-2xl border border-brand-100 bg-brand-50/70 p-4 text-sm">
              <div className="text-xs font-semibold text-brand-900/75">About the company</div>
              <div className="mt-1 font-semibold text-brand-950">{company.name}</div>
              <div className="mt-1 text-xs text-brand-900/65">
                {company.industry} · {company.size} employees · HQ {company.hq}
              </div>
              <div className="mt-2 text-xs text-brand-800/50">
                {company.openRoles} open roles (demo)
              </div>
            </div>
          ) : null}

          <div className="mt-5 grid gap-2">
            <Button
              type="button"
              className="w-full"
              size="lg"
              onClick={() => navigate('/login')}
            >
              Login to apply
            </Button>
            <Button type="button" className="w-full" variant="secondary" size="lg">
              Save job
            </Button>
          </div>

          <div className="mt-5 rounded-2xl border border-brand-100 bg-white p-4">
            <div className="text-xs font-semibold text-brand-900/75">Pro tip</div>
            <div className="mt-1 text-sm text-brand-900/65">
              Complete your profile to improve match scores and get shortlisted faster.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
