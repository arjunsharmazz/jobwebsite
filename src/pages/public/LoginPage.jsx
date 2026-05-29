import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setCredentials } from '../../store/authSlice.js';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { AuthShell } from '../../components/ui/AuthShell.jsx';
import { AuthMarketSnapshot } from '../../components/ui/AuthMarketSnapshot.jsx';
import { LogIn, Mail, Lock, UserCheck } from 'lucide-react';

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: '', password: '', role: 'candidate' },
  });

  const onSubmit = async (values) => {
    const fakeUser = {
      id: 'local',
      email: values.email,
      role: values.role,
      name: values.role === 'recruiter' ? 'Recruiter Profile' : 'Candidate Profile',
    };
    dispatch(setCredentials({ token: 'local-dev-token', user: fakeUser }));
    navigate(`/${fakeUser.role}`);
  };

  return (
    <AuthShell
      sideContent={<AuthMarketSnapshot />}
      title="Welcome back to Pro Workspace"
      subtitle="Access your profile, follow application pipelines, post careers and manage approvals instantly."
    >
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
          <LogIn size={20} className="text-brand-600" /> Sign In
        </h2>
        <p className="text-xs text-slate-500 font-semibold">
          Secure, authenticated role access for candidate and employer pipelines.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Mail size={12} /> Email address
          </label>
          <Input
            {...register('email', { required: true })}
            className="w-full rounded-xl border-slate-200"
            placeholder="you@example.com"
          />
        </div>
        
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Lock size={12} /> Password
          </label>
          <Input
            type="password"
            {...register('password', { required: true })}
            className="w-full rounded-xl border-slate-200"
            placeholder="••••••••"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <UserCheck size={12} /> Select Workspace Role
          </label>
          <select
            {...register('role')}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 outline-hidden ring-brand-100 focus:border-brand-300 focus:ring-4 transition-all"
          >
            <option value="candidate">Candidate Profile</option>
            <option value="recruiter">Recruiter / Employer</option>
            <option value="admin">Administrator</option>
          </select>
        </div>

        <Button
          type="submit"
          disabled={formState.isSubmitting}
          variant="glow"
          size="lg"
          className="w-full rounded-xl font-bold mt-2"
        >
          Sign In
        </Button>

        <div className="flex items-center justify-between text-xs font-bold text-slate-400 border-t border-slate-100 pt-4 mt-6">
          <span>Forgot password?</span>
          <Link to="/register" className="text-brand-600 hover:text-brand-850">
            Create account
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
