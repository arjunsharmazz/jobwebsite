import { Card } from './Card.jsx';
import { Badge } from './Badge.jsx';

export function AuthShell({ title, subtitle, children, sideContent }) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-40 bg-gradient-to-b from-brand-50 to-transparent" />
      <div className="mx-auto grid max-w-5xl gap-6 py-6 md:grid-cols-2 md:items-center md:py-12">
        <div className="hidden md:block">
          <Badge tone="brand">Secure</Badge>
          <div className="mt-3 text-3xl font-bold tracking-tight">
            {title}
          </div>
          {subtitle ? (
            <div className="mt-2 text-sm leading-6 text-brand-900/60">
              {subtitle}
            </div>
          ) : null}

          <div className="mt-6">
            {sideContent ?? (
              <div className="grid gap-3">
                {[
                  'Role-based access (Candidate / Recruiter / Admin)',
                  'JWT authentication + secure cookies',
                  'Email verification + OTP (next)',
                ].map((x) => (
                  <div
                    key={x}
                    className="rounded-2xl border border-brand-100 bg-white p-4 shadow-soft"
                  >
                    <div className="text-sm font-semibold text-slate-800">{x}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <Card className="p-6">{children}</Card>
      </div>
    </div>
  );
}

