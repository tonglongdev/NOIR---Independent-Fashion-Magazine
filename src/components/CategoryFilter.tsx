import type { FilterOption } from '../types/editorial';

interface CategoryFilterProps {
  active: FilterOption;
  onChange: (value: FilterOption) => void;
}

const OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'culture', label: 'Culture' },
  { value: 'art', label: 'Art' },
  { value: 'photography', label: 'Photography' },
];

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-outline-variant"
      role="tablist"
      aria-label="Filter archive by category"
    >
      {OPTIONS.map((option) => {
        const isActive = active === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`px-gutter-md py-gutter-sm font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary ${
              isActive
                ? 'bg-primary text-on-primary border border-primary'
                : 'bg-transparent text-on-surface-variant border border-outline hover:text-on-surface hover:border-primary'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
