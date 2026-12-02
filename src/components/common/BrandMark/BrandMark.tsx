import { cn } from '../../../utils/helpers';
import './BrandMark.css';

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={cn('wordmark', light && 'wordmark-light')} aria-label="FITVERSE">
      FITVERSE<span className="wordmark-dot">.</span>
    </span>
  );
}

export function BrandSymbol({
  className = 'w-8 h-8',
  variant,
}: {
  className?: string;
  variant?: 'landing' | 'header';
}) {
  const variantClass =
    variant === 'landing'
      ? 'brand-symbol-landing'
      : variant === 'header'
        ? 'brand-symbol-header'
        : '';

  return (
    <svg
      viewBox="0 0 100 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        'brand-symbol',
        variantClass,
        !variant && className,
        'transition-colors duration-300 ease-in-out',
      )}
      aria-label="FITVERSE Logo"
    >
      {/* Letter F (Clean aligned left edge & parallel middle bar gap) */}
      <path
        d="M6 6H68L61 18H27L35 32H53L46 44H42L47 53L40 65L6 6Z"
        fill="currentColor"
      />
      {/* Letter V (Continuous outer right/bottom edge with uniform gap) */}
      <path
        d="M80 6H94L50 82L43 70L80 6Z"
        fill="currentColor"
      />
    </svg>
  );
}
