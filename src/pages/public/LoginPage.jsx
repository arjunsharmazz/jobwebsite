import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setCredentials } from '../../store/authSlice.js';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { AuthShell } from '../../components/ui/AuthShell.jsx';
import { AuthMarketSnapshot } from '../../components/ui/AuthMarketSnapshot.jsx';

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: '', password: '', role: 'candidate' },
  });

  const onSubmit = async (values) => {
    // Temporary local login until backend auth endpoints are wired.
    const fakeUser = {
      id: 'local',
      email: values.email,
      role: values.role,
      name: values.role === 'recruiter' ? 'Recruiter' : 'Candidate',
    };
    dispatch(setCredentials({ token: 'local-dev-token', user: fakeUser }));
    navigate(`/${fakeUser.role}`);
  };

  return (
    <AuthShell
      sideContent={<AuthMarketSnapshot />}
      title="Welcome back"
      subtitle="Login to manage your profile, applications, jobs, and recruiter tools — with an enterprise-grade UI."
    >
      <div className="text-lg font-bold">Login</div>
      <div className="mt-1 text-sm text-brand-900/60">
        Secure role-based access for candidates, recruiters, and admins.
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3">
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
            <option value="admin">Admin</option>
          </select>
        </div>

        <Button
          type="submit"
          disabled={formState.isSubmitting}
          size="lg"
          className="mt-2 w-full"
        >
          Login
        </Button>

        <div className="flex items-center justify-between text-sm text-brand-900/60">
          <span>Forgot password (next)</span>
          <Link to="/register" className="font-semibold text-brand-700">
            Create account
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

