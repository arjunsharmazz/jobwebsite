import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading.jsx';
import { Carousel } from '../../components/ui/Carousel.jsx';

const heroImg =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1100&q=82&auto=format&fit=crop';

const categories = [
  {
    t: 'IT / Software',
    d: 'React, Node, Java, Python',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Data & Analytics',
    d: 'BI, SQL, ML, AI',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Sales & Marketing',
    d: 'Growth, Ads, B2B',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Design',
    d: 'UI/UX, Product Design',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Finance',
    d: 'Accounting, FP&A',
    img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Operations',
    d: 'Supply chain, Admin',
    img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'HR',
    d: 'TA, HRBP, People Ops',
    img: 'https://images.unsplash.com/photo-1520607162513-77705c0f556d?w=640&q=80&auto=format&fit=crop',
  },
  {
    t: 'Customer Success',
    d: 'Support, Onboarding',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=640&q=80&auto=format&fit=crop',
  },
];

const testimonials = [
  {
    quote:
      'Clean layout, fast search, and I could track every application in one place.',
    name: 'Ananya Sharma',
    role: 'Product Designer',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&q=80&auto=format&fit=crop&facepad=2',
  },
  {
    quote:
      'Posting roles and shortlisting felt lightweight. Our team adopted it in a day.',
    name: 'Rahul Menon',
    role: 'Hiring Manager',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&q=80&auto=format&fit=crop&facepad=2',
  },
  {
    quote:
      'Alerts for saved searches helped me respond quickly — especially for remote roles.',
    name: 'Priya Nair',
    role: 'Full-stack Developer',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&q=80&auto=format&fit=crop&facepad=2',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  const topCompanies = [
    { id: 'c1', name: 'Bluewave Tech', size: '200-1000', type: 'Product' },
    { id: 'c2', name: 'Nimbus Systems', size: '50-200', type: 'SaaS' },
    { id: 'c3', name: 'Vertex Labs', size: '1000+', type: 'Enterprise' },
    { id: 'c4', name: 'AsterWorks', size: '200-1000', type: 'FinTech' },
    { id: 'c5', name: 'NovaHire', size: '50-200', type: 'HR Tech' },
    { id: 'c6', name: 'SkyGrid', size: '200-1000', type: 'Cloud' },
  ];

  return (
    <div className="space-y-10 md:space-y-14">
      <section className="relative overflow-hidden rounded-3xl border border-brand-100/90 bg-gradient-to-b from-brand-50 via-white to-white p-5 sm:p-8 md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-200/45 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-brand-300/35 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">Trusted by recruiters</Badge>
              <Badge>Mobile-first</Badge>
              <Badge tone="success">Real-time alerts</Badge>
            </div>

            <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl md:text-5xl">
              Search, apply, and grow — with a calm, modern job portal.
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-brand-900/65 sm:text-lg">
              Discover roles across India and remote, save searches, apply in
              fewer steps, and stay updated with notifications built for busy
              candidates and hiring teams.
            </p>

            <form
              className="mt-6 grid gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]"
              onSubmit={(e) => {
                e.preventDefault();
                const s = q.trim();
                navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
              }}
            >
              <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                <div className="text-xs font-semibold text-brand-900/70">
                  Skills / Title
                </div>
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="React, Node.js, Data Analyst…"
                  className="mt-1"
                />
              </div>
              <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                <div className="text-xs font-semibold text-brand-900/70">
                  Location
                </div>
                <Input
                  placeholder="Bengaluru, Delhi, Remote…"
                  className="mt-1"
                />
              </div>
              <div className="flex items-end sm:col-span-2 lg:col-span-1">
                <Button type="submit" size="lg" className="w-full lg:w-auto">
                  Search jobs
                </Button>
              </div>
            </form>

            <div className="mt-4 flex flex-wrap gap-2">
              {['Remote', 'Fresher', 'Frontend', 'Backend', 'Internship'].map(
                (t) => (
                  <button
                    key={t}
                    onClick={() => navigate(`/jobs?q=${encodeURIComponent(t)}`)}
                    className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-brand-900/75 ring-1 ring-brand-200/90 transition hover:bg-brand-50 active:scale-[0.98]"
                    type="button"
                  >
                    {t}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-brand-100 bg-brand-50 shadow-soft sm:min-h-[280px] lg:min-h-[340px]">
            <img
              src={heroImg}
              alt="Team collaborating at a laptop in a bright office"
              width={1100}
              height={733}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 ease-out hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/55 via-brand-950/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/30 bg-white/95 p-4 shadow-soft backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-brand-950">
                    Built for clarity
                  </div>
                  <div className="mt-0.5 text-xs text-brand-900/55">
                    Fewer distractions, faster decisions.
                  </div>
                </div>
                <Button
                  size="sm"
                  type="button"
                  onClick={() => navigate('/register')}
                >
                  Get started
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works">
        <SectionHeading
          title="How it works"
          subtitle="A straightforward flow for candidates and recruiters — no clutter."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: '01',
              t: 'Create your profile',
              d: 'Add skills, experience, and preferences. Upload a resume once — reuse it everywhere.',
            },
            {
              step: '02',
              t: 'Search & shortlist',
              d: 'Filter by role, location, and salary band. Save searches and get alerts when new roles match.',
            },
            {
              step: '03',
              t: 'Apply & track',
              d: 'One-click apply where enabled. Track statuses and recruiter updates in your dashboard.',
            },
          ].map((x) => (
            <Card
              key={x.step}
              className="group p-5 transition-shadow hover:shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-sm font-bold text-white shadow-sm">
                  {x.step}
                </span>
                <div className="text-sm font-semibold text-brand-950">{x.t}</div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-900/65">{x.d}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Jobs by category"
          subtitle="Explore curated roles across high-demand categories — tap a card to search."
          right={
            <Link to="/jobs" className="text-sm font-semibold text-brand-700">
              Browse all
            </Link>
          }
        />

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((x) => (
            <button
              key={x.t}
              onClick={() => navigate(`/jobs?q=${encodeURIComponent(x.t)}`)}
              className="text-left"
              type="button"
            >
              <Card className="group overflow-hidden p-0 transition-shadow hover:shadow-soft">
                <div className="relative h-32 overflow-hidden sm:h-36">
                  <img
                    src={x.img}
                    alt=""
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/25 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-sm font-semibold text-white">{x.t}</div>
                  </div>
                </div>
                <div className="p-4 text-sm text-brand-900/65">{x.d}</div>
              </Card>
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            t: 'One-click apply',
            d: 'Apply faster with saved details and clear confirmation for each submission.',
          },
          {
            t: 'Recruiter tools',
            d: 'Publish jobs, manage applicants, and keep communication organized.',
          },
          {
            t: 'Real-time alerts',
            d: 'Stay informed with timely updates for applications and shortlisted roles.',
          },
        ].map((x) => (
          <Card
            key={x.t}
            className="p-5 transition-shadow hover:shadow-soft"
          >
            <div className="text-sm font-semibold text-brand-950">{x.t}</div>
            <p className="mt-2 text-sm leading-relaxed text-brand-900/65">{x.d}</p>
          </Card>
        ))}
      </section>

      <section>
        <SectionHeading
          title="What people say"
          subtitle="Early feedback from candidates and hiring teams using the product demo."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((x) => (
            <Card
              key={x.name}
              className="flex flex-col p-5 transition-shadow hover:shadow-soft"
            >
              <p className="text-sm leading-relaxed text-brand-900/70">
                “{x.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4">
                <img
                  src={x.avatar}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-white shadow-sm"
                />
                <div>
                  <div className="text-sm font-semibold text-brand-950">
                    {x.name}
                  </div>
                  <div className="text-xs text-brand-800/55">{x.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="companies">
        <SectionHeading
          title="Top companies hiring"
          subtitle="Follow verified employers and get alerts for new jobs."
          right={
            <Link to="/jobs" className="text-sm font-semibold text-brand-700">
              View all
            </Link>
          }
        />

        <Carousel
          items={topCompanies}
          ariaLabel="Top companies carousel"
          renderItem={(c) => (
            <Card className="p-5 transition-shadow hover:shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-600/10 text-sm font-bold text-brand-700 ring-1 ring-brand-200">
                  {c.name[0]}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-brand-950">{c.name}</div>
                  <div className="mt-0.5 text-xs text-brand-800/55">
                    {c.type} • {c.size}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="brand">Verified</Badge>
                <Badge>Actively hiring</Badge>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  className="text-xs font-semibold text-brand-800 hover:text-brand-950"
                >
                  Follow
                </button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/jobs')}
                >
                  View jobs
                </Button>
              </div>
            </Card>
          )}
        />
      </section>

      <section className="overflow-hidden rounded-3xl border border-brand-200/40 bg-gradient-to-br from-brand-900 via-brand-900 to-brand-950 px-5 py-10 text-white sm:px-8 md:px-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to find your next role or hire?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-100 sm:text-base">
              Join as a candidate to explore openings, or register as a
              recruiter to publish jobs and manage applicants — all in one
              streamlined workspace.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end sm:gap-3">
            <Button
              type="button"
              className="w-full bg-white text-brand-950 hover:bg-brand-50 sm:w-auto"
              onClick={() => navigate('/register')}
            >
              Create free account
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full border-white/35 bg-transparent text-white hover:bg-white/10 sm:w-auto"
              onClick={() => navigate('/jobs')}
            >
              Browse open jobs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
