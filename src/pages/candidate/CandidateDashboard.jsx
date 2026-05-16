import { Card } from '../../components/ui/Card.jsx';

export function CandidateDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-lg font-bold">Candidate dashboard</div>
        <div className="text-sm text-slate-600">
          Profile completion, saved jobs, applications, alerts.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { k: 'Profile completion', v: '35%' },
          { k: 'Applications', v: '2' },
          { k: 'Saved jobs', v: '4' },
        ].map((x) => (
          <Card key={x.k} className="p-5">
            <div className="text-xs text-slate-500">{x.k}</div>
            <div className="mt-1 text-2xl font-bold">{x.v}</div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <div className="text-sm font-semibold">Next up</div>
        <div className="mt-2 text-sm text-slate-600">
          We’ll wire this to real APIs: resume upload, parsing, ATS score, apply
          flow, and timeline statuses.
        </div>
      </Card>
    </div>
  );
}

