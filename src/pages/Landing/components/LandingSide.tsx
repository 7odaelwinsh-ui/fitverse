import { ArrowDownRight } from 'lucide-react';
import type { Theme } from '../../../types/theme';

interface LandingSideProps {
  theme: Theme;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  onSelectTheme: (theme: Theme) => void;
  onHoverChange: (theme: Theme | null) => void;
}

export function LandingSide({
  theme,
  eyebrow,
  heading,
  description,
  ctaLabel,
  onSelectTheme,
  onHoverChange,
}: LandingSideProps) {
  return (
    <section
      className={`landing-side landing-${theme}`}
      onMouseEnter={() => onHoverChange(theme)}
      onMouseLeave={() => onHoverChange(null)}
      onClick={() => onSelectTheme(theme)}
    >
      <div className={`landing-studio-bg studio-${theme}`} aria-hidden="true">
        <svg
          className="studio-geometry"
          viewBox="0 0 600 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {theme === 'women' ? (
            <>
              <circle cx="220" cy="340" r="190" stroke="currentColor" strokeOpacity="0.2" />
              <circle cx="220" cy="340" r="285" stroke="currentColor" strokeOpacity="0.1" />
              <path
                d="M50 670 C 170 460, 380 420, 520 220"
                stroke="currentColor"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />
            </>
          ) : (
            <>
              <circle cx="380" cy="340" r="185" stroke="currentColor" strokeOpacity="0.22" />
              <circle cx="380" cy="340" r="280" stroke="currentColor" strokeOpacity="0.1" />
              <path
                d="M90 210 L 520 640 M 150 680 L 500 220"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </>
          )}
        </svg>
      </div>

      <div className="landing-side-content">
        <div className="landing-side-label">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
          <p>{description}</p>
        </div>
        <button
          type="button"
          className={`entry-button entry-${theme}`}
          onClick={(event) => {
            event.stopPropagation();
            onSelectTheme(theme);
          }}
          onFocus={() => onHoverChange(theme)}
          onBlur={() => onHoverChange(null)}
        >
          {ctaLabel} <ArrowDownRight size={17} />
        </button>
      </div>
    </section>
  );
}
