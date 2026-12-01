import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, LockKeyhole, Mail } from 'lucide-react';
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
  const { selectedExperience, selectExperience, signup, login } = useAuth();

  const paramExperience = parseExperience(searchParams.get('experience'));
  const resolvedExperience: Theme = paramExperience ?? selectedExperience ?? theme;

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [showTerms, setShowTerms] = useState(false);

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
        ? 'A reset starts here.'
        : 'Good to see you.';
  const submitLabel =
    mode === 'signup'
      ? 'Create account'
      : mode === 'forgot'
        ? 'Send reset instructions'
        : 'Log in';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();

    if (mode === 'signup') {
      const password = String(form.get('password') ?? '');
      const confirm = String(form.get('confirm') ?? '');
      if (password !== confirm) {
        setFormError('The passwords do not match. Please check both fields.');
        return;
      }
      const name = String(form.get('name') ?? '').trim();
      setFormError('');
      const session = signup({
        name,
        email,
        experience: resolvedExperience,
      });
      navigate(`/${session.experience}`, { replace: true });
      return;
    }

    if (mode === 'login') {
      setFormError('');
      const session = login({
        email,
        experience: paramExperience ?? undefined,
      });
      navigate(`/${session.experience}`, { replace: true });
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const experienceQuery = paramExperience ? `?experience=${paramExperience}` : '';

  const eyebrow =
    mode === 'signup' ? 'START YOUR JOURNEY' : mode === 'forgot' ? 'ACCOUNT SUPPORT' : 'WELCOME BACK';
  const heading = submitted && mode === 'forgot' ? 'Check your inbox.' : title;
  const lede =
    submitted && mode === 'forgot'
      ? 'If an email service were connected, reset instructions would be sent to the address provided.'
      : mode === 'signup'
        ? `Create a profile to enter your ${resolvedExperience === 'women' ? 'Women' : 'Men'} training experience.`
        : mode === 'forgot'
          ? 'Enter your email address and we’ll explain the next step.'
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

          {mode !== 'forgot' && (
            <label className="auth-field">
              Password
              <span className="field-input">
                <LockKeyhole size={16} />
                <input
                  type="password"
                  name="password"
                  minLength={8}
                  placeholder="At least 8 characters"
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                  required
                />
              </span>
            </label>
          )}

          {mode === 'signup' && (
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

          {mode === 'signup' && (
            <div className="auth-extra-row">
              <label className="auth-field half-field">
                Date of birth
                <input type="date" name="dob" required />
              </label>
              <label className="auth-field half-field">
                Gender
                <select name="gender" defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Woman</option>
                  <option>Man</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </label>
            </div>
          )}

          {mode === 'login' && (
            <div className="auth-extra-row auth-login-options">
              <label className="check-label">
                <input type="checkbox" name="remember" defaultChecked /> Remember me
              </label>
              <Link to={`/forgot-password${experienceQuery}`}>Forgot password?</Link>
            </div>
          )}

          {mode === 'signup' && (
            <>
              <label className="check-label terms-check">
                <input type="checkbox" name="terms" required /> I agree to the{' '}
                <button
                  type="button"
                  className="inline-link"
                  aria-expanded={showTerms}
                  aria-controls="terms-preview"
                  onClick={() => setShowTerms((value) => !value)}
                >
                  terms and conditions
                </button>
              </label>
              {showTerms && (
                <p className="terms-preview" id="terms-preview">
                  Sample terms only: this prototype stores your session locally in this browser.
                  Replace this notice with reviewed legal terms before production launch.
                </p>
              )}
            </>
          )}

          {formError && (
            <span className="form-error" role="alert">
              {formError}
            </span>
          )}

          <button className="button auth-submit" type="submit">
            {submitLabel} <ArrowRight size={16} />
          </button>
        </form>
      ) : (
        <div className="reset-confirm">
          <span className="reset-icon">
            <Mail size={20} />
          </span>
          <p>
            This prototype does not send emails or confirm account ownership. No external email was
            dispatched.
          </p>
          <Link to={`/login${experienceQuery}`} className="button button-outline">
            Return to log in
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
