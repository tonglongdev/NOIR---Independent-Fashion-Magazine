import { Link } from 'react-router-dom';
import type { Article } from '../types/editorial';
import { EditorialPlate } from './EditorialPlate';

interface ArticleCardProps {
  article: Article;
  aspectClass?: string;
  headlineClass?: string;
  className?: string;
  showByline?: boolean;
  bylineText?: string;
  showExcerpt?: boolean;
  showDate?: boolean;
}

export function ArticleCard({
  article,
  aspectClass = 'aspect-[4/3]',
  headlineClass = 'text-headline-md',
  className = '',
  showByline = true,
  bylineText,
  showExcerpt = false,
  showDate = true,
}: ArticleCardProps) {
  return (
    <Link
      to={`/editorial/${article.slug}`}
      className={`group border-t border-outline pt-gutter-md flex flex-col gap-gutter-md ${className}`}
    >
      <div className={`${aspectClass} w-full bg-surface-container overflow-hidden`}>
        <EditorialPlate media={article.coverMedia} hoverZoom />
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant uppercase">
            <span className="w-1.5 h-1.5 bg-accent inline-block shrink-0" aria-hidden="true" />
            {article.category}
          </span>
          {showDate && (
            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
              {article.date}
            </span>
          )}
        </div>
        <h3
          className={`font-headline ${headlineClass} text-on-surface group-hover:text-on-surface-variant transition-colors duration-state-change text-balance`}
        >
          {article.title}
        </h3>
      </div>
      {showExcerpt && (
        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
          {article.subtitle}
        </p>
      )}
      {showByline && (
        <span className="font-body text-body-sm text-on-surface-variant">
          {bylineText ?? `By ${article.authorName}`}
        </span>
      )}
    </Link>
  );
}
