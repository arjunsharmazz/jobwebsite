import clsx from 'clsx';

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-4 focus:ring-brand-100 disabled:opacity-60 disabled:cursor-not-allowed';

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700',
    secondary:
      'bg-white text-brand-950 border border-brand-200 hover:bg-brand-50',
    ghost: 'bg-transparent text-brand-900/80 hover:bg-brand-50',
    dark: 'bg-brand-900 text-white hover:bg-brand-800',
  };

  const sizes = {
    sm: 'px-3 py-2 text-xs rounded-lg',
    md: 'px-4 py-2 text-sm',
    lg: 'px-4 py-3 text-sm',
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

