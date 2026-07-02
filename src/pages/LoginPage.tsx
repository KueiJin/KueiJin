import React, { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';
import AuthField from '../components/auth/AuthField';

const LoginPage: React.FC = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string })?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!email) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const res = await signIn(email.trim(), password);
    setSubmitting(false);
    if (res.error) {
      setErrors({ form: res.error });
      return;
    }
    navigate(from, { replace: true });
  };

  return (
    <AuthShell
      eyebrow="Acceso"
      title="Welcome back."
      description="Sign in to your account to manage your reservations and view recent palenque activity."
      footer={
        <>
          New to Tierra Negra?{' '}
          <Link to="/signup" className="text-copper hover:text-ember underline underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form id="login-form" onSubmit={handleSubmit} noValidate>
        <AuthField
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
        />
        <AuthField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="current-password"
          placeholder="••••••••"
        />

        {errors.form && (
          <div className="mb-6 border border-ember/40 bg-ember/5 px-4 py-3">
            <p className="text-lg font-extralight text-ember">{errors.form}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 text-lg uppercase tracking-[0.22em] font-extralight text-obsidian bg-copper hover:bg-ember disabled:opacity-60 disabled:cursor-not-allowed transition-colors px-6 py-4"
          style={{
            clipPath:
              'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)',
          }}
        >
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
