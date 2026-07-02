import React, { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';
import AuthField from '../components/auth/AuthField';

const SignupPage: React.FC = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; password?: string; form?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!fullName.trim()) e.fullName = 'Full name is required.';
    if (!email) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    else if (password.length < 8) e.password = 'Password must be at least 8 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const res = await signUp(email.trim(), password, fullName.trim());
    setSubmitting(false);
    if (res.error) {
      setErrors({ form: res.error });
      return;
    }
    if (res.needsConfirmation) {
      setNeedsConfirmation(true);
      return;
    }
    navigate('/', { replace: true });
  };

  if (needsConfirmation) {
    return (
      <AuthShell
        eyebrow="Almost there"
        title="Check your inbox."
        description="We sent a confirmation link to your email. Click it to activate your account, then return here to sign in."
        footer={
          <Link to="/login" className="text-copper hover:text-ember underline underline-offset-4">
            Go to sign in
          </Link>
        }
      >
        <div className="border border-jade/40 bg-jade/5 px-5 py-4">
          <p className="text-lg font-extralight text-bone/80">
            Account created for <span className="text-copper">{email}</span>. The email may take a minute to arrive.
          </p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="Únase a nosotros"
      title="Create your account."
      description="Join our circle to book palenque visits, follow new batch releases, and receive correspondence from the maestro mezcalero."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-copper hover:text-ember underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <form id="signup-form" onSubmit={handleSubmit} noValidate>
        <AuthField
          id="fullName"
          label="Full name"
          value={fullName}
          onChange={setFullName}
          error={errors.fullName}
          autoComplete="name"
          placeholder="Your full name"
        />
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
          autoComplete="new-password"
          placeholder="Minimum 8 characters"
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
          {submitting ? 'Creating…' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  );
};

export default SignupPage;
