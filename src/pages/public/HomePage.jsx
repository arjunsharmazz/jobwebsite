import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Badge } from '../../components/ui/Badge.jsx';
import { useState } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading.jsx';
import { Carousel } from '../../components/ui/Carousel.jsx';
import { motion } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Sparkles,
  Star,
  Users,
  Award,
  ShieldCheck,
  TrendingUp,
  Zap,
  MapPin,
  Briefcase,
  Layers,
  SearchIcon,
  MousePointerClick,
  SlidersHorizontal,
  ChevronRight,
  Check
} from 'lucide-react';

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
    quote: 'Clean layout, fast search, and I could track every application in one place. Truly premium.',
    name: 'Ananya Sharma',
    role: 'Product Designer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=128&q=80&auto=format&fit=crop&facepad=2',
  },
  {
    quote: 'Posting roles and shortlisting felt lightweight. Our team adopted it in a single day.',
    name: 'Rahul Menon',
    role: 'Hiring Manager',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&q=80&auto=format&fit=crop&facepad=2',
  },
  {
    quote: 'Alerts for saved searches helped me respond quickly — especially for remote roles.',
    name: 'Priya Nair',
    role: 'Full-stack Developer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&q=80&auto=format&fit=crop&facepad=2',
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
    { id: 'c6', name: 'SkyGrid Cloud', size: '200-1000', type: 'Cloud' },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-8 sm:pb-12 overflow-visible">
      {/* 3D Background Decorative Floating Mesh Orbs */}
      <div className="relative">
        <div className="absolute -top-20 -left-10 h-80 w-80 rounded-full bg-linear-to-tr from-brand-400/20 to-cyan-400/20 blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-linear-to-bl from-purple-400/10 to-indigo-400/20 blur-3xl animate-float-medium pointer-events-none" />

        {/* Hero Section */}
        <section
          className="relative overflow-visible rounded-3xl sm:rounded-[48px] border border-white bg-linear-to-br from-white/90 via-white/40 to-brand-50/20 px-4 py-8 shadow-soft sm:px-12 sm:py-20 backdrop-blur-md"
        >
          {/* Animated 3D geometric meshes inside Hero */}
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-cyan-400 to-indigo-500 rounded-full blur-xl opacity-30 animate-pulse pointer-events-none" />
          
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="max-w-3xl space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-2.5"
              >
                <Badge tone="brand" className="px-3 py-1 flex items-center gap-1">
                  <Sparkles size={12} className="text-brand-600 fill-brand-300" />
                  Premium Job Hub
                </Badge>
                <Badge className="bg-slate-100 text-slate-800 border-none font-bold">
                  Futuristic 3D UX
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1]"
              >
                Build your next career move with{' '}
                <span className="text-gradient-brand">clarity & speed.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                JobPortal Pro delivers an outstanding, interactive experience for candidates and recruiters. Discover premium opportunities and manage workflows with high visual polish.
              </motion.p>

              {/* Dynamic search input box with glows */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid gap-3 sm:gap-4 sm:grid-cols-[minmax(0,1fr)_auto] max-w-2xl bg-white/60 p-2 rounded-2xl sm:rounded-[32px] border border-slate-200/80 shadow-md backdrop-blur-md focus-within:ring-2 focus-within:ring-brand-400 focus-within:border-transparent transition-all duration-300"
              >
                <form
                  className="flex items-center gap-2 pl-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const s = q.trim();
                    navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
                  }}
                >
                  <Search className="text-slate-400 shrink-0" size={20} />
                  <Input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search titles, skills, or companies..."
                    className="border-none bg-transparent py-3 focus:ring-0 focus:outline-none w-full text-slate-800 placeholder-slate-400 font-medium"
                  />
                  <Button type="submit" variant="glow" size="lg" className="rounded-2xl shrink-0 font-bold">
                    Explore Jobs
                  </Button>
                </form>
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="justify-center border-slate-200 bg-white text-slate-800 hover:bg-slate-50 font-bold rounded-2xl sm:hidden"
                  onClick={() => navigate('/register')}
                >
                  Create Account
                </Button>
              </motion.div>

              {/* Key Platform stats with glowing borders */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="grid gap-3 sm:gap-4 grid-cols-3 max-w-lg pt-3 sm:pt-4"
              >
                {[
                  { v: '12K+', l: 'Jobs Live', g: 'from-brand-500 to-indigo-500' },
                  { v: '4.9/5', l: 'Candidate rating', g: 'from-cyan-500 to-teal-500' },
                  { v: '98%', l: 'Response rate', g: 'from-purple-500 to-pink-500' },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl border border-white/60 bg-white/70 shadow-xs text-center transition-all duration-300 hover:shadow-md hover:border-brand-200"
                  >
                    <div className={`text-lg sm:text-2xl font-bold bg-linear-to-r ${stat.g} bg-clip-text text-transparent`}>
                      {stat.v}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {stat.l}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right-side 3D Glass Interactive Deck - hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 80 }}
              className="relative aspect-square max-w-sm mx-auto w-full lg:max-w-none hidden lg:flex items-center justify-center"
            >
              {/* Floating element 1 */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-400/20 via-transparent to-cyan-300/30 rounded-full filter blur-2xl animate-pulse" />
              
              {/* Main Card simulating 3D interface depth */}
              <div className="relative w-full max-w-[340px] p-6 rounded-[40px] border border-white/60 bg-slate-900/95 text-white shadow-2xl animate-float-medium backdrop-blur-lg overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 rounded-full blur-xl" />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-300">Live Workspace Pulse</span>
                  </div>
                  <Sparkles size={14} className="text-cyan-400" />
                </div>

                <div className="mt-8 space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-cyan-500/25 text-cyan-400 shrink-0">
                      <SearchIcon size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-300">Smart Job Tracking</div>
                      <div className="text-[11px] text-slate-400 mt-1">Status cards with instant alerts</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-purple-500/25 text-purple-400 shrink-0">
                      <MousePointerClick size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-300">Fast Apply Flow</div>
                      <div className="text-[11px] text-slate-400 mt-1">Single click profile sharing</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-teal-500/25 text-teal-400 shrink-0">
                      <SlidersHorizontal size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-300">Granular Search</div>
                      <div className="text-[11px] text-slate-400 mt-1">Experience, salary & location sliders</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Launch Free Account <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

              {/* Smaller overlaying 3D element */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-slate-100 p-4 rounded-3xl shadow-lg flex items-center gap-3 animate-float-fast max-w-[200px]">
                <div className="h-9 w-9 rounded-xl bg-brand-100 text-brand-600 grid place-items-center">
                  <Award size={18} />
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-slate-900">Top Match</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Matched with verified roles</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      {/* Designed for high-growth teams */}
      <section className="space-y-6 sm:space-y-10">
        <div className="text-center space-y-3">
          <SectionHeading
            title="Designed for high-growth teams"
            subtitle="Delivering modern hiring experiences with clean SaaS polish across every screen."
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              t: 'Glassmorphic Workflows',
              d: 'Soft layered cards and blur surfaces help recruiters focus on what matters most.',
              icon: <Layers className="text-brand-600" size={20} />,
            },
            {
              t: 'Fast Search & Filters',
              d: 'Search by skill, company, experience, location, and application status instantly.',
              icon: <Search className="text-cyan-500" size={20} />,
            },
            {
              t: 'Built-in Candidate Pulse',
              d: 'Know who is active, who replied, and which roles are trending today in real time.',
              icon: <TrendingUp className="text-purple-600" size={20} />,
            },
            {
              t: 'Secure Collaboration',
              d: 'Share notes, shortlist profiles, and manage approvals in one premium hub.',
              icon: <ShieldCheck className="text-emerald-600" size={20} />,
            },
          ].map((x) => (
            <motion.div variants={itemVariants} key={x.t}>
              <Card hoverEffect={true} className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="h-11 w-11 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs mb-5">
                    {x.icon}
                  </div>
                  <div className="text-sm font-bold text-slate-900">{x.t}</div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500">{x.d}</p>
                </div>
                <div className="mt-6 flex justify-end">
                  <div className="text-brand-600 group-hover:translate-x-1 transition-transform">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Job Categories */}
      <section className="space-y-6 sm:space-y-8">
        <SectionHeading
          title="Job categories"
          subtitle="Explore top hiring categories with polished role previews."
          right={
            <Link to="/jobs" className="text-sm font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
              Browse all <ChevronRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {categories.map((x, i) => (
            <motion.button
              key={x.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              type="button"
              onClick={() => navigate(`/jobs?q=${encodeURIComponent(x.t)}`)}
              className="group overflow-hidden rounded-2xl sm:rounded-[32px] border border-slate-200/80 bg-white/70 shadow-xs hover:shadow-md hover:border-brand-200/80 transition-all duration-300 text-left cursor-pointer"
            >
              <div className="relative h-28 sm:h-40 overflow-hidden rounded-t-2xl sm:rounded-t-[32px]">
                <img
                  src={x.img}
                  alt={x.t}
                  width={640}
                  height={360}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-5 text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  <Briefcase size={14} className="text-cyan-400" />
                  {x.t}
                </div>
              </div>
              <div className="p-3 sm:p-5 text-[10px] sm:text-xs text-slate-500 font-medium">{x.d}</div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="overflow-visible rounded-3xl sm:rounded-[48px] border border-slate-900 bg-slate-900 px-4 py-8 text-white shadow-xl sm:px-12 sm:py-16 relative">
        <div className="absolute -top-10 right-20 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />
        
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="space-y-5">
            <Badge tone="brand" className="bg-white/10 text-cyan-300 border-none font-bold py-1">
              Pricing Options
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">
              Transparent pricing for teams and individual recruiters.
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Choose the right plan to scale your hiring pipeline, engage top talent, and simplify recruiting operations with premium reporting and automation.
            </p>
            <div className="space-y-3 pt-4">
              {['Advanced application tracking', 'Built-in collaborative notes', 'Automated email alerts'].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <div className="h-5 w-5 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                    <Check size={12} />
                  </div>
                  {feat}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
            {[
              {
                name: 'Starter',
                price: 'Free',
                detail: 'Basic job posting and tracking.',
                button: 'Get started',
                featured: false,
              },
              {
                name: 'Growth',
                price: '₹1,999',
                detail: 'Advanced listings and team tools.',
                button: 'Go Growth',
                featured: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                detail: 'Dedicated support & API access.',
                button: 'Contact sales',
                featured: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl sm:rounded-[32px] border p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.featured
                    ? 'bg-slate-800/80 border-cyan-400/50 shadow-md shadow-cyan-950 ring-1 ring-cyan-400/40 sm:-translate-y-2'
                    : 'bg-slate-800/30 border-white/5 hover:border-white/10'
                }`}
              >
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                    {plan.name}
                  </div>
                  <div className="mt-4 text-2xl font-bold">{plan.price}</div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{plan.detail}</p>
                </div>
                <Button
                  type="button"
                  variant={plan.featured ? 'glow' : 'secondary'}
                  className={`mt-6 w-full text-xs font-bold rounded-xl py-2 ${
                    plan.featured ? 'text-white' : 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                  }`}
                  onClick={() => navigate('/register')}
                >
                  {plan.button}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What people say */}
      <section className="space-y-6 sm:space-y-10">
        <SectionHeading
          title="What people say"
          subtitle="Trusted by candidates and hiring leaders who value clarity, speed, and premium design."
        />
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((x, i) => (
            <motion.div
              key={x.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card hoverEffect={true} className="flex flex-col justify-between p-6 h-full">
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={14} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 font-medium">“{x.quote}”</p>
                </div>
                <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <img
                    src={x.avatar}
                    alt={x.name}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-xs"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{x.name}</div>
                    <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{x.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Top Companies */}
      <section id="companies" className="space-y-6 sm:space-y-8">
        <SectionHeading
          title="Top companies hiring"
          subtitle="Follow verified employers and get alerts for new jobs."
          right={
            <Link to="/jobs" className="text-sm font-bold text-brand-700 flex items-center gap-1">
              View all <ChevronRight size={14} />
            </Link>
          }
        />

        <Carousel
          items={topCompanies}
          ariaLabel="Top companies carousel"
          renderItem={(c) => (
            <Card hoverEffect={true} className="p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-linear-to-tr from-brand-500/10 to-cyan-500/10 text-sm font-bold text-brand-700 ring-1 ring-brand-100/50">
                  {c.name[0]}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900">{c.name}</div>
                  <div className="mt-1 text-[10px] font-semibold text-slate-400">
                    {c.type} • {c.size}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <Badge tone="brand" className="px-2 py-0.5 text-[9px] flex items-center gap-0.5">
                  <Sparkles size={8} className="fill-brand-200" /> Verified
                </Badge>
                <Badge className="px-2 py-0.5 text-[9px] bg-emerald-50 text-emerald-700 border-none font-bold">
                  Actively hiring
                </Badge>
              </div>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-50 pt-4">
                <button
                  type="button"
                  className="text-xs font-bold text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  Follow
                </button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="rounded-xl py-1 text-xs"
                  onClick={() => navigate('/jobs')}
                >
                  View jobs
                </Button>
              </div>
            </Card>
          )}
        />
      </section>

      {/* CTA section */}
      <section className="overflow-hidden rounded-3xl sm:rounded-[48px] border border-brand-100 bg-linear-to-tr from-brand-50/50 via-white to-cyan-50/50 px-4 py-8 shadow-soft sm:px-12 sm:py-16 relative">
        <div className="absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none" />
        <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full bg-brand-300/20 blur-3xl pointer-events-none animate-pulse" />
        
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center relative">
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-brand-600">
              Ready for premium hiring?
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Launch your next hiring wave with elegance.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              Start with a refined, premium job experience built for fast decisions, higher conversion, and deeper candidate trust.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <Button type="button" variant="glow" size="lg" className="rounded-2xl font-bold" onClick={() => navigate('/register')}>
              Start hiring now
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="rounded-2xl font-bold bg-white"
              onClick={() => navigate('/jobs')}
            >
              Browse jobs
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
