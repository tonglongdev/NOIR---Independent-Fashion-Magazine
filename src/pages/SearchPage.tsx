import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { SearchInput } from '../components/SearchInput';
import { ARTICLES } from '../data/editorial';

const DEFAULT_FEATURED_SLUGS = [
  'the-monolith-in-draped-wool',
  'nocturnal-studies-in-silver-gelatin',
  'concrete-and-silk-brutalism-in-motion',
  'charred-monoliths',
  '3am-outerwear-berlin-underground',
];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const handleQueryChange = (next: string) => {
    if (!next) {
      setSearchParams({});
    } else {
      setSearchParams({ q: next }, { replace: true });
    }
  };

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) {
      const map = new Map(ARTICLES.map((a) => [a.slug, a]));
      return DEFAULT_FEATURED_SLUGS.map((slug) => map.get(slug)).filter(
        (a): a is NonNullable<typeof a> => a !== undefined
      );
    }

    return ARTICLES.filter((article) => {
      const haystack = [
        article.title,
        article.subtitle,
        article.category,
        article.authorName,
        article.location,
        article.date,
        ...article.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [query]);

  const trimmed = query.trim();

  return (
    <>
      <SearchInput
        value={query}
        onChange={handleQueryChange}
        onSelectSuggestion={(q) => handleQueryChange(q)}
      />

      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-section-sm">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
            {trimmed ? `Results for "${trimmed}"` : 'Popular Stories'}
          </h1>
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
            {results.length} {results.length === 1 ? 'ENTRY' : 'ENTRIES'}
          </span>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
            {results.map((article, idx) => {
              const isTopRow = idx < 2;
              return (
                <ArticleCard
                  key={article.id}
                  article={article}
                  className={isTopRow ? 'md:col-span-6' : 'md:col-span-4'}
                  aspectClass={isTopRow ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  headlineClass={isTopRow ? 'text-headline-md' : 'text-headline-sm'}
                  showByline={false}
                />
              );
            })}
          </div>
        ) : (
          <div className="border border-outline bg-surface-container p-section-md text-left flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              0 RESULTS FOUND
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
              Nothing matched your query.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Try searching by discipline (Fashion, Culture, Art, Photography)
              or city (Paris, Tokyo, Berlin).
            </p>
            <div className="pt-gutter-sm">
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-md uppercase hover:bg-accent hover:text-on-accent transition-colors whitespace-nowrap shrink-0"
              >
                Reset Search
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
