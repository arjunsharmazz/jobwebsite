import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/Input.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { AuthShell } from '../../components/ui/AuthShell.jsx';
import { AuthMarketSnapshot } from '../../components/ui/AuthMarketSnapshot.jsx';
import { UserPlus, Mail, Lock, User, UserCheck } from 'lucide-react';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { name: '', email: '', password: '', role: 'candidate' },
  });

  const onSubmit = async () => {
    // Proceed to login
    navigate('/login');
  };

  return (
    <AuthShell
      sideContent={<AuthMarketSnapshot />}
      title="Create candidate or employer workspace"
      subtitle="Register below to upload resumes, apply to live roles, track hiring statistics and shortlist candidate applications."
    >
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
          <UserPlus size={20} className="text-brand-600" /> Create Account
        </h2>
        <p className="text-xs text-slate-500 font-semibold">
          Begin tracking applications and active jobs in premium workflows.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <User size={12} /> Full name
          </label>
          <Input
            {...register('name', { required: true })}
            className="w-full rounded-xl border-slate-200"
            placeholder="John Doe"
          />
        </div>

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
            <Lock size={12} /> Choose password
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
            <UserCheck size={12} /> Join Platform As
          </label>
          <select
            {...register('role')}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 outline-hidden ring-brand-100 focus:border-brand-300 focus:ring-4 transition-all"
          >
            <option value="candidate">Candidate Profile</option>
            <option value="recruiter">Recruiter / Employer</option>
          </select>
        </div>

        <Button
          type="submit"
          disabled={formState.isSubmitting}
          variant="glow"
          size="lg"
          className="w-full rounded-xl font-bold mt-2"
        >
          Sign Up
        </Button>

        <div className="text-center text-xs font-bold text-slate-400 border-t border-slate-100 pt-4 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-600 hover:text-brand-850">
            Sign In
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
