import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import type { Article } from '../types/editorial';
import { EditorialPlate } from './EditorialPlate';

interface FeaturedArticleProps {
  article: Article;
  variant?: 'overlapping' | 'split';
}

export function FeaturedArticle({
  article,
  variant = 'overlapping',
}: FeaturedArticleProps) {
  const { ref, visible } = useReveal();

  if (variant === 'split') {
    return (
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-sm border-b border-outline">
        <Link
          to={`/editorial/${article.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
        >
          <div className="lg:col-span-8 aspect-[16/9] w-full bg-surface-container overflow-hidden border border-outline">
            <EditorialPlate media={article.coverMedia} hoverZoom priority />
          </div>
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-block bg-accent text-on-accent px-gutter-sm py-gutter-xs font-label text-label-md uppercase whitespace-nowrap shrink-0">
                Featured / {article.category}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                {article.date}
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase group-hover:text-on-surface-variant transition-colors text-balance">
              {article.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {article.subtitle}
            </p>
            <span className="font-mono text-mono-sm text-on-surface-variant pt-gutter-sm border-t border-outline-variant">
              By {article.authorName}
            </span>
          </div>
        </Link>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className={`max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-b border-outline reveal-item ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md mb-section-sm">
        <span className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant uppercase">
          <span className="w-1.5 h-1.5 bg-accent inline-block" aria-hidden="true" />
          Featured Monograph
        </span>
        <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {article.date}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 lg:col-start-1 relative z-10 flex flex-col gap-gutter-lg">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase lg:-mr-24 text-balance">
            {article.title}
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {article.subtitle}
          </p>
          <div className="flex items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md max-w-md">
            <span className="font-mono text-mono-sm text-on-surface-variant">
              By {article.authorName}
            </span>
            <Link
              to={`/editorial/${article.slug}`}
              className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface uppercase border-b border-outline pb-gutter-xs hover:border-accent transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Story</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Link
            to={`/editorial/${article.slug}`}
            className="group block aspect-[3/4] w-full bg-surface-container overflow-hidden border border-outline"
          >
            <EditorialPlate media={article.coverMedia} hoverZoom />
          </Link>
        </div>
      </div>
    </section>
  );
}
