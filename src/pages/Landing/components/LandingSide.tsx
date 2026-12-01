import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import type { Theme } from '../../../types/theme';

interface LandingSideProps {
  theme: Theme;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  indexLabel: string;
  onSelectTheme: (theme: Theme) => void;
}

export function LandingSide({
  theme,
  eyebrow,
  heading,
  description,
  ctaLabel,
  indexLabel,
  onSelectTheme,
}: LandingSideProps) {
  return (
    <section className={`landing-side landing-${theme}`}>
      <div className={`landing-studio-bg studio-${theme}`} aria-hidden="true">
        <span className="studio-glow studio-glow-primary" />
        <span className="studio-glow studio-glow-secondary" />
        <svg
          className="studio-geometry"
          viewBox="0 0 600 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {theme === 'women' ? (
            <>
              <circle cx="240" cy="330" r="190" stroke="currentColor" strokeOpacity="0.18" />
              <circle cx="240" cy="330" r="285" stroke="currentColor" strokeOpacity="0.1" />
              <path
                d="M60 660 C 170 460, 390 420, 540 220"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="1.2"
              />
            </>
          ) : (
            <>
              <circle cx="360" cy="340" r="185" stroke="currentColor" strokeOpacity="0.2" />
              <circle cx="360" cy="340" r="280" stroke="currentColor" strokeOpacity="0.1" />
              <path
                d="M80 200 L 520 640 M 140 680 L 500 220"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            </>
          )}
        </svg>
      </div>
      <div className="side-shade" aria-hidden="true" />

      <div className="landing-side-content">
        <div className="landing-side-label">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
          <p>{description}</p>
        </div>
        <Link
          className={`entry-button entry-${theme}`}
          to="/dashboard"
          onClick={() => onSelectTheme(theme)}
        >
          {ctaLabel} <ArrowDownRight size={17} />
        </Link>
      </div>

      <span className="side-index">{indexLabel}</span>
    </section>
  );
}
