import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandSymbol, Wordmark } from '../../components/common/BrandMark/BrandMark';
import { ThemeControl } from '../../components/shared/ThemeControl/ThemeControl';
import { useTheme } from '../../context/ThemeContext';
import { LandingSide } from './components/LandingSide';
import './Landing.css';

export function Landing() {
  const { setTheme } = useTheme();

  return (
    <main className="landing-screen">
      <div className="landing-grain" aria-hidden="true" />

      <LandingSide
        theme="women"
        eyebrow="YOUR MOVEMENT, YOUR WAY"
        heading="Women"
        description="Build strength on your own terms."
        ctaLabel="Explore women"
        indexLabel="01 / 02"
        onSelectTheme={setTheme}
      />

      <section className="landing-center">
        <div className="landing-nav">
          <Link to="/auth/login">Log in</Link>
          <Link to="/auth/signup" className="landing-signup">
            Create account <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="landing-center-content">
          <BrandSymbol variant="landing" />
          <span className="eyebrow center-eyebrow">A UNIFIED TRAINING UNIVERSE</span>
          <h1>
            <Wordmark />
          </h1>
          <p className="landing-tagline">
            Find your rhythm.
            <br />
            <em>Make it yours.</em>
          </p>
          <span className="landing-divider" />
          <p className="landing-note">
            Training, recovery and everyday wellbeing—shaped around the way you move.
          </p>
          <div className="landing-theme-hint">
            <span className="hint-line" />
            Choose your experience
            <span className="hint-line" />
          </div>
          <ThemeControl />
        </div>

        <div className="landing-center-bottom">
          <span>MOVE WITH INTENTION</span>
          <span>FITVERSE · 2026</span>
        </div>
      </section>

      <LandingSide
        theme="men"
        eyebrow="PRECISION MEETS PURPOSE"
        heading="Men"
        description="Build a practice that moves you forward."
        ctaLabel="Explore men"
        indexLabel="02 / 02"
        onSelectTheme={setTheme}
      />
    </main>
  );
}
