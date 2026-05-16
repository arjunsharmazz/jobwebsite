import clsx from 'clsx';

export function Badge({ tone = 'slate', className, children }) {
  const tones = {
    slate: 'bg-brand-50 text-brand-900 ring-1 ring-brand-100/80',
    brand: 'bg-brand-100 text-brand-800 ring-1 ring-brand-200/60',
    success: 'bg-emerald-50 text-emerald-700',
    warn: 'bg-amber-50 text-amber-800',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

