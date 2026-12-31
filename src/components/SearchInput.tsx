import { Search, X } from 'lucide-react';
import { SUGGESTED_SEARCHES } from '../data/editorial';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSelectSuggestion: (query: string) => void;
}

export function SearchInput({
  value,
  onChange,
  onSelectSuggestion,
}: SearchInputProps) {
  return (
    <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pt-section-md pb-section-sm border-b border-outline">
      <label className="flex flex-col gap-gutter-md">
        <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
          Search the NOIR Archive
        </span>
        <div className="flex items-center gap-gutter-md border-b border-outline focus-within:border-primary pb-gutter-md transition-colors">
          <Search
            className="w-6 h-6 text-on-surface-variant shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type an artist, issue, or theme..."
            autoFocus
            className="w-full bg-transparent border-0 p-0 font-display text-display-md-mobile md:text-display-lg text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Clear search query"
              className="inline-flex items-center justify-center w-10 h-10 text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </label>

      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-lg">
        <span className="font-mono text-mono-sm text-on-surface-variant uppercase mr-gutter-sm">
          Suggested:
        </span>
        {SUGGESTED_SEARCHES.map((item) => {
          const isSelected =
            value.trim().toLowerCase() === item.query.toLowerCase();
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectSuggestion(item.query)}
              className={`border px-gutter-md py-gutter-xs font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-outline text-on-surface-variant hover:text-on-surface hover:border-primary'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
