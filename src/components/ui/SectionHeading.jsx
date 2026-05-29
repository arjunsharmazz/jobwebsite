import clsx from 'clsx';

export function SectionHeading({ title, subtitle, right, className }) {
  return (
    <div className={clsx('flex flex-wrap items-center justify-between gap-x-4 gap-y-3', className)}>
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
          {title}
        </div>
        {subtitle ? (
          <div className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            {subtitle}
          </div>
        ) : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

