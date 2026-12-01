import { categories } from '../../../data/exercises';

type CategoryOption = (typeof categories)[number];

interface CategoryFilterProps {
  selected: CategoryOption;
  onSelect: (category: CategoryOption) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by exercise category">
      {categories.map((item) => (
        <button
          type="button"
          key={item}
          className={selected === item ? 'filter-pill selected' : 'filter-pill'}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
