import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LockKeyhole, Mail } from 'lucide-react';
import { AuthLayout } from '../../../components/layout/AuthLayout/AuthLayout';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import type { AuthMode, Theme } from '../../../types';
import '../Auth.css';

function parseExperience(value: string | null): Theme | null {
  return value === 'women' || value === 'men' ? value : null;
}

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { selectedExperience, selectExperience, signup, login, resetPassword } = useAuth();

  const paramExperience = parseExperience(searchParams.get('experience'));
  const resolvedExperience: Theme = paramExperience ?? selectedExperience ?? theme;
  const nextParam = searchParams.get('next');
  const safeNext =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : null;

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (paramExperience) {
      selectExperience(paramExperience);
    }
  }, [paramExperience, selectExperience]);

  const handleExperienceSwitch = (next: Theme) => {
    selectExperience(next);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('experience', next);
    setSearchParams(nextParams, { replace: true });
  };

  const title =
    mode === 'signup'
      ? 'Create your space.'
      : mode === 'forgot'
        ? 'Set a new password.'
        : 'Good to see you.';
  const submitLabel =
    mode === 'signup'
      ? 'Create account'
      : mode === 'forgot'
        ? 'Update local password'
        : 'Log in';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const confirm = String(form.get('confirm') ?? '');

    if (mode !== 'login' && password !== confirm) {
      setFormError('The passwords do not match. Please check both fields.');
      return;
    }

    if (mode !== 'login' && password.length < 8) {
      setFormError('Use at least 8 characters for your password.');
      return;
    }

    setFormError('');
    setSubmitting(true);

    try {
      if (mode === 'signup') {
        const name = String(form.get('name') ?? '').trim();
        const session = await signup({
          name,
          email,
          password,
          experience: resolvedExperience,
        });
        navigate(safeNext ?? `/${session.experience}`, { replace: true });
        return;
      }

      if (mode === 'login') {
        const session = await login({
          email,
          password,
          experience: paramExperience ?? undefined,
        });
        navigate(safeNext ?? `/${session.experience}`, { replace: true });
        return;
      }

      await resetPassword({ email, password });
      setSubmitted(true);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Something went wrong. Try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const experienceQuery = paramExperience ? `?experience=${paramExperience}` : '';

  const eyebrow =
    mode === 'signup' ? 'START YOUR JOURNEY' : mode === 'forgot' ? 'ACCOUNT SUPPORT' : 'WELCOME BACK';
  const heading = submitted && mode === 'forgot' ? 'Password updated.' : title;
  const lede =
    submitted && mode === 'forgot'
      ? 'Your local password has been replaced. Log in with the new password to continue.'
      : mode === 'signup'
        ? `Create a profile to enter your ${resolvedExperience === 'women' ? 'Women' : 'Men'} training experience.`
        : mode === 'forgot'
          ? 'Accounts live on this device. Enter your email and choose a new local password.'
          : 'Log in to continue your saved training experience.';

  const footerSwitch = !submitted ? (
    <p className="auth-switch">
      {mode === 'signup' ? (
        <>
          Already have an account? <Link to={`/login${experienceQuery}`}>Log in</Link>
        </>
      ) : mode === 'forgot' ? (
        <Link to={`/login${experienceQuery}`}>Return to log in</Link>
      ) : (
        <>
          New to FITVERSE? <Link to={`/signup${experienceQuery}`}>Create an account</Link>
        </>
      )}
    </p>
  ) : null;

  return (
    <AuthLayout eyebrow={eyebrow} heading={heading} lede={lede} footerSwitch={footerSwitch}>
      {!submitted ? (
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode !== 'forgot' && (
            <div className="auth-experience-bar" role="group" aria-label="Selected training experience">
              <span className="auth-experience-label">Experience</span>
              <div className="auth-experience-pills">
                <button
                  type="button"
                  className={`auth-exp-pill${resolvedExperience === 'women' ? ' is-selected' : ''}`}
                  aria-pressed={resolvedExperience === 'women'}
                  onClick={() => handleExperienceSwitch('women')}
                >
                  Women
                </button>
                <button
                  type="button"
                  className={`auth-exp-pill${resolvedExperience === 'men' ? ' is-selected' : ''}`}
                  aria-pressed={resolvedExperience === 'men'}
                  onClick={() => handleExperienceSwitch('men')}
                >
                  Men
                </button>
              </div>
            </div>
          )}

          {mode === 'signup' && (
            <label className="auth-field">
              Full name
              <input
                type="text"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>
          )}

          <label className="auth-field">
            Email address
            <span className="field-input">
              <Mail size={16} />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </span>
          </label>

          <label className="auth-field">
            {mode === 'forgot' ? 'New password' : 'Password'}
            <span className="field-input">
              <LockKeyhole size={16} />
              <input
                type="password"
                name="password"
                minLength={8}
                placeholder="At least 8 characters"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                required
              />
            </span>
          </label>

          {(mode === 'signup' || mode === 'forgot') && (
            <label className="auth-field">
              Confirm password
              <input
                type="password"
                name="confirm"
                minLength={8}
                placeholder="Enter your password again"
                autoComplete="new-password"
                required
              />
            </label>
          )}

          {mode === 'login' && (
            <div className="auth-extra-row auth-login-options">
              <span className="auth-local-hint">Stored on this device</span>
              <Link to={`/forgot-password${experienceQuery}`}>Forgot password?</Link>
            </div>
          )}

          {mode === 'signup' && (
            <label className="check-label terms-check">
              <input type="checkbox" name="terms" required /> I understand my account and activity
              are stored only in this browser.
            </label>
          )}

          {formError && (
            <span className="form-error" role="alert">
              {formError}
            </span>
          )}

          <button className="button auth-submit" type="submit" disabled={submitting}>
            {submitting ? 'Working…' : submitLabel} <ArrowRight size={16} />
          </button>
        </form>
      ) : (
        <div className="reset-confirm">
          <span className="reset-icon">
            <CheckCircle2 size={20} />
          </span>
          <p>
            Your password was updated on this device. Use it the next time you log in.
          </p>
          <Link to={`/login${experienceQuery}`} className="button button-outline">
            Return to log in
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
