import { Search, X } from 'lucide-react';
import './SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (nextValue: string) => void;
  placeholder: string;
  ariaLabel: string;
  clearable?: boolean;
  variant?: 'library' | 'supplement';
}

export function SearchBar({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearable = true,
  variant = 'library',
}: SearchBarProps) {
  if (variant === 'supplement') {
    return (
      <label className="supplement-search">
        <Search size={15} />
        <input
          aria-label={ariaLabel}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    );
  }

  return (
    <div className="library-search">
      <Search size={17} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {clearable && value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange('')}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
