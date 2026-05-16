import clsx from 'clsx';

export function Card({ className, children }) {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-brand-100/90 bg-white shadow-soft',
        className,
      )}
    >
      {children}
    </div>
  );
}

