import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Input } from '../ui/Input.jsx';
import { Button } from '../ui/Button.jsx';
import { ScrollToTopButton } from '../ui/ScrollToTopButton.jsx';
import { Briefcase, Building2, Search, User, LogOut, Sparkles, LayoutDashboard, Compass } from 'lucide-react';

const linkBase =
  'text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900';

export function AppShell({ children }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-200/50 bg-white/75 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-6">
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="relative h-11 w-11 rounded-2xl bg-linear-to-tr from-brand-600 to-cyan-500 text-white grid place-items-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
                <Briefcase size={20} className="text-white" />
                <div className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-cyan-400 border-2 border-white animate-pulse" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1">
                  JobPortal Pro <Sparkles size={12} className="text-cyan-500 fill-cyan-400" />
                </div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400/90">
                  Next-Gen Workspace
                </div>
              </div>
            </NavLink>

            <nav className="hidden items-center gap-1 md:flex">
              <NavLink
                to="/jobs"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? 'bg-brand-50/80 text-brand-700 font-bold border border-brand-100/50' : 'border border-transparent'}`
                }
              >
                <Compass size={16} />
                Find Jobs
              </NavLink>
              <a
                href="#companies"
                className={`${linkBase} border border-transparent`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  setTimeout(() => {
                    document
                      ?.getElementById('companies')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }, 50);
                }}
              >
                <Building2 size={16} />
                Companies
              </a>
            </nav>
          </div>

          <form
            className="hidden w-full max-w-sm items-center gap-2 md:flex relative"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
            }}
          >
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search jobs, skills, companies…"
                className="pl-10 pr-4 py-2.5 bg-slate-50/80 hover:bg-slate-100/60 focus:bg-white rounded-2xl border-slate-200/80 transition-all duration-300 w-full"
              />
            </div>
            <Button type="submit" variant="glow" size="md" className="px-5 font-bold rounded-2xl">
              Search
            </Button>
          </form>

          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-xs font-bold md:hidden flex items-center gap-1 ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`
              }
            >
              <Compass size={14} />
              Jobs
            </NavLink>
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all"
                >
                  Register
                </NavLink>
              </>
            ) : (
              <div className="flex items-center gap-1.5">
                <NavLink
                  to={`/${user.role}`}
                  className="rounded-xl bg-brand-50/80 text-brand-700 hover:bg-brand-100/80 border border-brand-100/50 px-4 py-2 text-sm font-semibold flex items-center gap-1.5 transition-all"
                >
                  <LayoutDashboard size={14} />
                  Dashboard
                </NavLink>
                <button
                  onClick={() => dispatch(logout())}
                  className="rounded-xl p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 border border-transparent hover:border-red-100 transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-3 md:hidden">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search jobs…"
                className="pl-8 py-2 bg-slate-50 rounded-xl w-full"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" className="px-4">
              Go
            </Button>
          </form>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto w-full max-w-6xl px-4 py-8 pb-20 sm:pb-24 flex-1"
      >
        {children}
      </motion.main>

      <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-lg font-bold text-gradient-cyan tracking-tight">
              <Briefcase size={20} className="text-cyan-400" />
              JobPortal Pro
            </div>
            <div className="max-w-md text-sm leading-relaxed text-slate-400">
              Enterprise-ready job search and recruiter workspace with premium glassmorphism, responsive workflows, and elegant transitions.
            </div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400/90">
              Platform
            </div>
            <div className="mt-4 space-y-3.5 text-sm text-slate-300">
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/jobs">
                Browse Jobs
              </NavLink>
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/login">
                Candidate Portal
              </NavLink>
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/register">
                Post a Job
              </NavLink>
            </div>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400/90">
              Support
            </div>
            <div className="mt-4 space-y-3.5 text-sm text-slate-300">
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/privacy">
                Privacy Policy
              </NavLink>
              <NavLink className="block hover:text-cyan-450 transition-colors" to="/terms">
                Terms of Service
              </NavLink>
              <NavLink className="block hover:text-cyan-450 transition-colors" to="/support">
                Contact Support
              </NavLink>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} JobPortal Pro. Designed for modern builders. All rights reserved.
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}
