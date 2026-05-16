import { Card } from '../../components/ui/Card.jsx';

export function AdminDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-lg font-bold">Admin dashboard</div>
        <div className="text-sm text-slate-600">
          Moderation, analytics, recruiter verification.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { k: 'Users', v: '80k' },
          { k: 'Recruiters', v: '1.2k' },
          { k: 'Jobs', v: '12k' },
          { k: 'Reports', v: '14' },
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
          We’ll add a dedicated React admin panel app and connect moderation &
          analytics APIs.
        </div>
      </Card>
    </div>
  );
}

