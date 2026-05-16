import clsx from 'clsx';

export function SectionHeading({ title, subtitle, right, className }) {
  return (
    <div className={clsx('flex flex-wrap items-end justify-between gap-x-4 gap-y-2', className)}>
      <div>
        <div className="text-lg font-bold tracking-tight text-brand-950 md:text-xl">
          {title}
        </div>
        {subtitle ? (
          <div className="mt-1 text-sm text-brand-900/60">{subtitle}</div>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

