import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Input } from '../ui/Input.jsx';
import { Button } from '../ui/Button.jsx';
import { ScrollToTopButton } from '../ui/ScrollToTopButton.jsx';
import { Briefcase, Building2, Search, User, LogOut, Sparkles, LayoutDashboard, Compass, Menu, X } from 'lucide-react';

const linkBase =
  'text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900';

export function AppShell({ children }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/75 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="flex items-center gap-3 sm:gap-6">
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="relative h-9 w-9 sm:h-11 sm:w-11 rounded-xl sm:rounded-2xl bg-linear-to-tr from-brand-600 to-cyan-500 text-white grid place-items-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
                <Briefcase size={18} className="text-white sm:hidden" />
                <Briefcase size={20} className="text-white hidden sm:block" />
                <div className="absolute -top-1 -right-1 h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 rounded-full bg-cyan-400 border-2 border-white animate-pulse" />
              </div>
              <div className="leading-tight">
                <div className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1">
                  JobPortal Pro <Sparkles size={12} className="text-cyan-500 fill-cyan-400 hidden sm:inline" />
                </div>
                <div className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400/90 hidden sm:block">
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

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Desktop auth buttons */}
            <div className="hidden md:flex items-center gap-1.5">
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

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="mx-auto max-w-6xl px-3 pb-2.5 md:hidden">
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
              setMobileMenuOpen(false);
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search jobs…"
                className="pl-8 py-2.5 bg-slate-50 rounded-xl w-full text-sm"
              />
            </div>
            <Button type="submit" variant="primary" size="sm" className="px-4 rounded-xl">
              Go
            </Button>
          </form>
        </div>

        {/* Mobile slide-down menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden md:hidden border-t border-slate-100"
            >
              <div className="mx-auto max-w-6xl px-3 py-4 space-y-2">
                <NavLink
                  to="/jobs"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`
                  }
                >
                  <Compass size={18} />
                  Find Jobs
                </NavLink>
                <a
                  href="#companies"
                  className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    navigate('/');
                    setTimeout(() => {
                      document?.getElementById('companies')?.scrollIntoView({ behavior: 'smooth' });
                    }, 50);
                  }}
                >
                  <Building2 size={18} />
                  Companies
                </a>

                <div className="border-t border-slate-100 pt-2 mt-2">
                  {!user ? (
                    <div className="flex flex-col gap-2">
                      <NavLink
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors"
                      >
                        Login
                      </NavLink>
                      <NavLink
                        to="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-3 text-sm font-bold text-white shadow-sm transition-all"
                      >
                        Register
                      </NavLink>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <NavLink
                        to={`/${user.role}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl bg-brand-50/80 text-brand-700 hover:bg-brand-100/80 border border-brand-100/50 px-4 py-3 text-sm font-bold transition-all"
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </NavLink>
                      <button
                        onClick={() => {
                          dispatch(logout());
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto w-full max-w-6xl px-3 sm:px-4 py-6 sm:py-8 pb-16 sm:pb-24 flex-1"
      >
        {children}
      </motion.main>

      <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:py-12 grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 space-y-4">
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
            <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-3.5 text-sm text-slate-300">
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
            <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-3.5 text-sm text-slate-300">
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/privacy">
                Privacy Policy
              </NavLink>
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/terms">
                Terms of Service
              </NavLink>
              <NavLink className="block hover:text-cyan-400 transition-colors" to="/support">
                Contact Support
              </NavLink>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-800/80 py-4 sm:py-6 text-center text-xs text-slate-500 px-4">
          © {new Date().getFullYear()} JobPortal Pro. Designed for modern builders. All rights reserved.
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}
