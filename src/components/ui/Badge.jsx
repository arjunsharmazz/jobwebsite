import clsx from 'clsx';

export function Badge({ tone = 'slate', className, children }) {
  const tones = {
    slate: 'bg-white/85 text-slate-800 ring-1 ring-slate-200 shadow-sm',
    brand: 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100',
    success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
    warn: 'bg-amber-50 text-amber-800 ring-1 ring-amber-100',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

