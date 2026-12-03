import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, Info } from 'lucide-react';
import { BrandSymbol, Wordmark } from '../../common/BrandMark/BrandMark';
import { ThemeToggle } from '../../common/ThemeToggle/ThemeToggle';
import './AuthLayout.css';

interface AuthLayoutProps {
  eyebrow: string;
  heading: string;
  lede: string;
  children: ReactNode;
  footerSwitch?: ReactNode;
}

export function AuthLayout({ eyebrow, heading, lede, children, footerSwitch }: AuthLayoutProps) {
  return (
    <div className="auth-page">
      <ThemeToggle className="auth-theme-toggle" />
      <div className="auth-aside">
        <Link to="/" className="auth-back">
          <ArrowDownRight size={15} /> Explore FITVERSE
        </Link>
        <div className="auth-aside-content">
          <span className="eyebrow">YOUR PRACTICE, YOUR PACE</span>
          <h1>
            Wellbeing is
            <br />
            <em>a way forward.</em>
          </h1>
          <p>A considered approach to movement, recovery and the habits around them.</p>
          <div className="auth-aside-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        <span className="auth-side-foot">FITVERSE · MEMBER EXPERIENCE</span>
      </div>

      <div className="auth-main">
        <div className="auth-card">
          <Link to="/" className="auth-brand">
            <BrandSymbol variant="header" />
            <Wordmark />
          </Link>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
          <p className="auth-lede">{lede}</p>
          {children}
          {footerSwitch}
          <div className="auth-local-note">
            <Info size={14} />
            <span>
              Your account and activity are stored only in this browser. Clearing site data removes
              them from this device.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
