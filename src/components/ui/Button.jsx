import clsx from 'clsx';
import { motion } from 'framer-motion';

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-4 focus:ring-brand-100/80 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const variants = {
    primary:
      'bg-linear-to-r from-brand-600 to-brand-700 text-white shadow-soft hover:from-brand-750 hover:to-brand-850',
    secondary:
      'bg-white/80 backdrop-blur-md text-brand-950 border border-brand-200/80 hover:bg-brand-50/50',
    ghost: 'bg-transparent text-brand-900/85 hover:bg-brand-50/50',
    dark: 'bg-slate-900 text-white hover:bg-slate-800 border border-slate-700/50',
    glow: 'bg-linear-to-r from-cyan-500 to-brand-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs rounded-xl',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-sm rounded-2xl',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
