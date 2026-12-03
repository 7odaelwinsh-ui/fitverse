import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandSymbol, Wordmark } from '../../components/common/BrandMark/BrandMark';
import { ThemeToggle } from '../../components/common/ThemeToggle/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import type { Theme } from '../../types/theme';
import { LandingSide } from './components/LandingSide';
import './Landing.css';

export function Landing() {
  const { selectExperience } = useAuth();
  const { setLandingHover } = useTheme();
  const navigate = useNavigate();
  const [hoveredSide, setHoveredSide] = useState<Theme | null>(null);

  const handleHoverChange = (side: Theme | null) => {
    setHoveredSide(side);
    setLandingHover(side);
  };

  useEffect(() => {
    return () => setLandingHover(null);
  }, [setLandingHover]);

  const handleSelectExperience = (experience: Theme) => {
    setLandingHover(null);
    selectExperience(experience);
    navigate(`/signup?experience=${experience}`);
  };

  return (
    <main
      className="landing-screen"
      data-active={hoveredSide ?? 'neutral'}
      data-hover={hoveredSide ?? undefined}
    >
      <div className="landing-backdrop" aria-hidden="true">
        <div className="landing-gradient-base" />
        <video
          className="landing-video"
          src="/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="landing-glow landing-glow-women" />
        <div className="landing-glow landing-glow-men" />
      </div>
      <div className="landing-vignette" aria-hidden="true" />
      <div className="landing-grain" aria-hidden="true" />

      <LandingSide
        theme="women"
        eyebrow="YOUR MOVEMENT, YOUR WAY"
        heading="Women"
        description="Build strength on your own terms."
        ctaLabel="Explore women"
        onSelectTheme={handleSelectExperience}
        onHoverChange={handleHoverChange}
      />

      <section className="landing-center">
        <nav className="landing-nav" aria-label="Account links">
          <ThemeToggle className="landing-theme-toggle" />
          <Link to="/login">Log in</Link>
          <Link to="/signup" className="landing-signup">
            Create account <ArrowUpRight size={13} />
          </Link>
        </nav>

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
        onSelectTheme={handleSelectExperience}
        onHoverChange={handleHoverChange}
      />
    </main>
  );
}
