import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthShell({ title, subtitle, children, sideContent }) {
  return (
    <div className="relative">
      {/* Decorative Orbs */}
      <div className="pointer-events-none absolute -top-12 -left-12 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto grid max-w-5xl gap-8 py-6 md:grid-cols-2 md:items-center md:py-12"
      >
        <div className="hidden md:block space-y-6">
          <div className="flex">
            <Badge tone="brand" className="px-3 py-1 flex items-center gap-1 font-bold">
              <ShieldCheck size={12} /> SECURE AUTHORIZATION
            </Badge>
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
            {title}
          </div>
          {subtitle && (
            <div className="text-xs font-semibold leading-relaxed text-slate-500">
              {subtitle}
            </div>
          )}

          <div className="mt-8">
            {sideContent ?? (
              <div className="grid gap-4">
                {[
                  'Secure single sign-on workspace features',
                  'Advanced JWT encryption security standard',
                  'Encrypted cookies for seamless page reloads',
                ].map((x) => (
                  <div
                    key={x}
                    className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-md p-4 shadow-xs"
                  >
                    <div className="text-xs font-bold text-slate-800 flex items-center gap-2">
                      <Sparkles size={14} className="text-brand-600 fill-brand-200" />
                      {x}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <Card className="p-8 md:p-10 border border-slate-200">{children}</Card>
      </motion.div>
    </div>
  );
}
