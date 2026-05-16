import { Card } from '../../components/ui/Card.jsx';

export function RecruiterDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-lg font-bold">Recruiter dashboard</div>
        <div className="text-sm text-slate-600">
          Post jobs, manage applicants, schedule interviews.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { k: 'Active jobs', v: '3' },
          { k: 'Applicants', v: '18' },
          { k: 'Shortlisted', v: '5' },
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
          Backend wiring: company verification, job CRUD, applicant filters,
          status changes, and resume downloads.
        </div>
      </Card>
    </div>
  );
}

