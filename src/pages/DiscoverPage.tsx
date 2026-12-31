import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { CategoryFilter } from '../components/CategoryFilter';
import { FeaturedArticle } from '../components/FeaturedArticle';
import { ARTICLES } from '../data/editorial';
import type { Category, FilterOption } from '../types/editorial';

const VALID_CATEGORIES = new Set<FilterOption>([
  'all',
  'fashion',
  'culture',
  'art',
  'photography',
]);

const GRID_LAYOUT: {
  slug: string;
  colSpan: string;
  aspect: string;
  headline: string;
}[] = [
  {
    slug: 'nocturnal-studies-in-silver-gelatin',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[3/4]',
    headline: 'text-headline-md',
  },
  {
    slug: 'concrete-and-silk-brutalism-in-motion',
    colSpan: 'md:col-span-8',
    aspect: 'aspect-[16/9]',
    headline: 'text-headline-lg-mobile md:text-headline-lg',
  },
  {
    slug: '3am-outerwear-berlin-underground',
    colSpan: 'md:col-span-5',
    aspect: 'aspect-[4/3]',
    headline: 'text-headline-md',
  },
  {
    slug: 'charred-monoliths',
    colSpan: 'md:col-span-3',
    aspect: 'aspect-square',
    headline: 'text-headline-sm',
  },
  {
    slug: 'architectures-of-draped-silence',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[3/4]',
    headline: 'text-headline-md',
  },
  {
    slug: 'selvedge-and-oxidation-macro-studies',
    colSpan: 'md:col-span-6',
    aspect: 'aspect-[4/3]',
    headline: 'text-headline-md',
  },
  {
    slug: 'the-return-of-independent-print-zines',
    colSpan: 'md:col-span-6',
    aspect: 'aspect-[16/9]',
    headline: 'text-headline-md',
  },
];

export function DiscoverPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [extraRevealed, setExtraRevealed] = useState(false);

  const rawCat = (searchParams.get('cat') ?? 'all').toLowerCase() as FilterOption;
  const activeFilter: FilterOption = VALID_CATEGORIES.has(rawCat)
    ? rawCat
    : 'all';

  const handleFilterChange = (next: FilterOption) => {
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: next });
    }
  };

  const featuredArticle = ARTICLES[0];

  const orderedGridArticles = useMemo(() => {
    const map = new Map(ARTICLES.map((a) => [a.slug, a]));
    return GRID_LAYOUT.map((spec) => {
      const article = map.get(spec.slug);
      return article ? { article, spec } : null;
    }).filter((item): item is NonNullable<typeof item> => item !== null);
  }, []);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') {
      return orderedGridArticles.filter(
        ({ article }) => !article.isExtra || extraRevealed
      );
    }

    const cat = activeFilter as Category;
    return orderedGridArticles.filter(({ article }) => article.category === cat);
  }, [activeFilter, extraRevealed, orderedGridArticles]);

  const showLoadMore = activeFilter === 'all' && !extraRevealed;

  return (
    <>
      {/* HEADER: THE ARCHIVE. + CATEGORY FILTER NAV */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pt-section-md pb-gutter-xl border-b border-outline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div>
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase block mb-gutter-sm tabular-nums">
              INDEX VOL. 01 — 14
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase">
              THE ARCHIVE.
            </h1>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm">
            Curated essays, visual portfolios, and cultural dispatches from our
            independent editorial desk.
          </p>
        </div>

        <CategoryFilter active={activeFilter} onChange={handleFilterChange} />
      </section>

      {/* FEATURED ARTICLE IN FIRST VIEWPORT */}
      <FeaturedArticle article={featuredArticle} variant="split" />

      {/* ASYMMETRIC ARTICLE GRID */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {visibleItems.map(({ article, spec }) => (
            <ArticleCard
              key={article.id}
              article={article}
              className={
                activeFilter === 'all' ? spec.colSpan : 'md:col-span-6'
              }
              aspectClass={
                activeFilter === 'all' ? spec.aspect : 'aspect-[4/3]'
              }
              headlineClass={spec.headline}
            />
          ))}
        </div>

        {showLoadMore && (
          <div className="mt-section-md pt-gutter-xl border-t border-outline flex justify-center">
            <button
              type="button"
              onClick={() => setExtraRevealed(true)}
              className="inline-flex items-center justify-center bg-transparent text-on-surface border border-outline px-gutter-xl py-gutter-md uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:border-primary hover:bg-surface-container whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Load More Archive</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}
