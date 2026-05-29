import clsx from 'clsx';

export function Input({ className, ...props }) {
  return (
    <input
      className={clsx(
        'w-full rounded-2xl border border-brand-100 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none ring-brand-100/70 placeholder:text-slate-400 transition focus:border-brand-300 focus:ring focus:ring-brand-100/70',
        className,
      )}
      {...props}
    />
  );
}

