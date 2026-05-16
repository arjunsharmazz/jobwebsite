import clsx from 'clsx';

export function Input({ className, ...props }) {
  return (
    <input
      className={clsx(
        'w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-brand-200 focus:border-brand-300 focus:ring',
        className,
      )}
      {...props}
    />
  );
}

