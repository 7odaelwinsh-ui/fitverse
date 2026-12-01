import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { AuthLayout } from '../../../components/layout/AuthLayout/AuthLayout';
import type { AuthMode } from '../../../types';
import '../Auth.css';

export function AuthScreen({ mode }: { mode: AuthMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [showTerms, setShowTerms] = useState(false);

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
    if (mode === 'signup' && form.get('password') !== form.get('confirm')) {
      setFormError('The passwords do not match. Please check both fields.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const eyebrow =
    mode === 'signup' ? 'START YOUR JOURNEY' : mode === 'forgot' ? 'ACCOUNT SUPPORT' : 'WELCOME BACK';
  const heading = submitted && mode === 'forgot' ? 'Check your inbox.' : title;
  const lede =
    submitted && mode === 'forgot'
      ? 'If accounts were connected, reset instructions would be sent to the address provided.'
      : mode === 'signup'
        ? 'Create a profile to shape your training experience.'
        : mode === 'forgot'
          ? 'Enter your email address and we’ll explain the next step.'
          : 'Log in to continue your practice.';

  const footerSwitch = !submitted ? (
    <p className="auth-switch">
      {mode === 'signup' ? (
        <>
          Already have an account? <Link to="/auth/login">Log in</Link>
        </>
      ) : mode === 'forgot' ? (
        <Link to="/auth/login">Return to log in</Link>
      ) : (
        <>
          New to FITVERSE? <Link to="/auth/signup">Create an account</Link>
        </>
      )}
    </p>
  ) : null;

  return (
    <AuthLayout eyebrow={eyebrow} heading={heading} lede={lede} footerSwitch={footerSwitch}>
      {!submitted ? (
        <form className="auth-form" onSubmit={handleSubmit}>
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
                <input type="checkbox" name="remember" /> Remember me
              </label>
              <Link to="/auth/forgot-password">Forgot password?</Link>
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
                  Sample terms only: this prototype has no account service or data retention. Replace
                  this notice with reviewed legal terms before real sign-up is offered.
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
      ) : mode === 'forgot' ? (
        <div className="reset-confirm">
          <span className="reset-icon">
            <Mail size={20} />
          </span>
          <p>
            This prototype does not send emails or confirm account ownership. No account data was
            stored.
          </p>
          <Link to="/auth/login" className="button button-outline">
            Return to log in
          </Link>
        </div>
      ) : (
        <div className="reset-confirm">
          <span className="reset-icon">
            <ShieldCheck size={20} />
          </span>
          <p>
            This screen is a visual prototype only. No account was created and no information was
            saved.
          </p>
          <Link to="/dashboard" className="button button-outline">
            Explore sample dashboard
          </Link>
        </div>
      )}
    </AuthLayout>
  );
}
