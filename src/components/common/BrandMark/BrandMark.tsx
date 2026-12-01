import { cn } from '../../../utils/helpers';
import './BrandMark.css';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={cn('wordmark', light && 'wordmark-light')} aria-label="FITVERSE">
      FITVERSE<span className="wordmark-dot">.</span>
    </span>
  );
}

export function BrandSymbol({ variant = 'header' }: { variant?: 'landing' | 'header' }) {
  return (
    <span className={variant === 'landing' ? 'brand-symbol' : 'brand-mark'} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
