import { ArrowRight } from 'lucide-react';
import type { Supplement } from '../../../types/supplement';

interface SupplementListProps {
  items: Supplement[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function SupplementList({ items, activeId, onSelect }: SupplementListProps) {
  return (
    <nav className="supplement-list" aria-label="Supplement topics">
      {items.map((item) => (
        <button
          type="button"
          key={item.id}
          className={`supplement-choice${activeId === item.id ? ' active' : ''}`}
          onClick={() => onSelect(item.id)}
          aria-current={activeId === item.id ? 'true' : undefined}
        >
          <span>
            <small>{item.group}</small>
            <b>{item.name}</b>
          </span>
          <ArrowRight size={15} />
        </button>
      ))}
      {items.length === 0 && (
        <p className="supplement-empty">No matching topics. Try a broader search.</p>
      )}
    </nav>
  );
}
