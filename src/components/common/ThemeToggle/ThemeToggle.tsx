import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';
import { cn } from '../../../utils/helpers';

export function ThemeToggle({ className }: { className?: string }) {
  const { colorMode, toggleColorMode } = useTheme();
  const isLight = colorMode === 'light';
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <button
      type="button"
      className={cn('icon-button theme-toggle', className)}
      onClick={toggleColorMode}
      aria-label={label}
      title={label}
    >
      {isLight ? <Moon size={17} /> : <Sun size={17} />}
    </button>
  );
}
