import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Input } from '../ui/Input.jsx';
import { Button } from '../ui/Button.jsx';
import { ScrollToTopButton } from '../ui/ScrollToTopButton.jsx';

const linkBase =
  'text-sm font-medium px-3 py-2 rounded-lg transition-colors text-brand-900/75 hover:bg-brand-50 hover:text-brand-950';

export function AppShell({ children }) {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-brand-100/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <NavLink to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-brand-600 text-white grid place-items-center shadow-soft">
                JP
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-brand-950">JobPortal Pro</div>
                <div className="text-xs text-brand-800/55">Naukri-inspired</div>
              </div>
            </NavLink>

            <nav className="hidden items-center gap-1 md:flex">
              <NavLink
                to="/jobs"
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? 'bg-brand-100/80 text-brand-950 shadow-sm' : ''}`
                }
              >
                Jobs
              </NavLink>
              <a
                href="#companies"
                className={linkBase}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                  setTimeout(() => {
                    document
                      ?.getElementById('companies')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }, 0);
                }}
              >
                Companies
              </a>
            </nav>
          </div>

          <form
            className="hidden w-full max-w-md items-center gap-2 md:flex"
            onSubmit={(e) => {
              e.preventDefault();
              const s = q.trim();
              navigate(s ? `/jobs?q=${encodeURIComponent(s)}` : '/jobs');
            }}
          >
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by skill, company, title…"
              className="py-2.5"
            />
            <Button type="submit" size="lg" className="px-5">
              Search
            </Button>
          </form>

          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold md:hidden ${isActive ? 'bg-brand-100/90 text-brand-950' : 'text-brand-900/80 hover:bg-brand-50'}`
              }
            >
              Jobs
            </NavLink>
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-brand-900/80 hover:bg-brand-50"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="rounded-xl bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Register
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to={`/${user.role}`}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-brand-900/80 hover:bg-brand-50"
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={() => dispatch(logout())}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-brand-900/80 hover:bg-brand-50"
                >
                  Logout
                </button>
              </>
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
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search jobs…"
              className="py-2.5"
            />
            <Button type="submit" className="px-5">
              Go
            </Button>
          </form>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="mx-auto w-full max-w-6xl px-4 py-6 pb-20 sm:pb-24"
      >
        {children}
      </motion.main>

      <footer className="border-t border-brand-100/90 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-sm font-bold text-brand-950">JobPortal Pro</div>
            <div className="mt-2 text-sm text-brand-900/65">
              Professional job portal platform inspired by modern enterprise UX.
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-brand-900/70">Explore</div>
            <div className="mt-3 space-y-2 text-sm text-brand-900/60">
              <NavLink className="block hover:text-brand-700" to="/jobs">
                Jobs
              </NavLink>
              <NavLink className="block hover:text-brand-700" to="/login">
                Login
              </NavLink>
              <NavLink className="block hover:text-brand-700" to="/register">
                Register
              </NavLink>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-brand-900/70">Legal</div>
            <div className="mt-3 space-y-2 text-sm text-brand-900/60">
              <span className="block">Privacy</span>
              <span className="block">Terms</span>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-100/80 py-4 text-center text-xs text-brand-800/50">
          © {new Date().getFullYear()} JobPortal Pro. All rights reserved.
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  );
}

