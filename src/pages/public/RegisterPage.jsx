import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { AuthShell } from '../../components/ui/AuthShell.jsx';
import { AuthMarketSnapshot } from '../../components/ui/AuthMarketSnapshot.jsx';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { name: '', email: '', password: '', role: 'candidate' },
  });

  const onSubmit = async () => {
    // Backend wiring comes next (email verification + OTP).
    navigate('/login');
  };

  return (
    <AuthShell
      sideContent={<AuthMarketSnapshot />}
      title="Create your account"
      subtitle="Build your profile, upload resume, apply to jobs, and get real-time status updates."
    >
      <div className="text-lg font-bold">Create account</div>
      <div className="mt-1 text-sm text-brand-900/60">
        Candidate & Recruiter signups with verification flows.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3">
        <div>
          <label className="text-xs font-semibold text-brand-900/70">Name</label>
          <Input
            {...register('name', { required: true })}
            className="mt-1"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-900/70">Email</label>
          <Input
            {...register('email', { required: true })}
            className="mt-1"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-900/70">
            Password
          </label>
          <Input
            type="password"
            {...register('password', { required: true })}
            className="mt-1"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-brand-900/70">Role</label>
          <select
            {...register('role')}
            className="mt-1 w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-brand-950 outline-none ring-brand-200 focus:border-brand-300 focus:ring"
          >
            <option value="candidate">Candidate</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </div>

        <Button
          type="submit"
          disabled={formState.isSubmitting}
          size="lg"
          className="mt-2 w-full"
        >
          Register
        </Button>

        <div className="text-center text-sm text-brand-900/60">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-700">
            Login
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

