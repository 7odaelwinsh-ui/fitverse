import { useTheme } from '../../../context/ThemeContext';
import './ThemeControl.css';

export function ThemeControl() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-control" aria-label="Choose your visual experience">
      <button
        type="button"
        className={theme === 'women' ? 'theme-choice active' : 'theme-choice'}
        onClick={() => setTheme('women')}
        aria-pressed={theme === 'women'}
      >
        <span className="theme-orb women-orb" />
        Women
      </button>
      <button
        type="button"
        className={theme === 'men' ? 'theme-choice active' : 'theme-choice'}
        onClick={() => setTheme('men')}
        aria-pressed={theme === 'men'}
      >
        <span className="theme-orb men-orb" />
        Men
      </button>
    </div>
  );
}
