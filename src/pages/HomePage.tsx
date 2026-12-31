import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { FeaturedArticle } from '../components/FeaturedArticle';
import { NewsletterSection } from '../components/NewsletterSection';
import { ARTICLES, ASSETS, DEPARTMENTS } from '../data/editorial';
import { useReveal } from '../hooks/useReveal';

export function HomePage() {
  const latestReveal = useReveal();
  const deptReveal = useReveal();

  const coverEssay = ARTICLES[0];
  const featuredMonograph = ARTICLES[1];
  const silverGelatin = ARTICLES[2];
  const concreteSilk = ARTICLES[3];
  const berlinOuterwear = ARTICLES[4];
  const charredMonoliths = ARTICLES[5];

  return (
    <>
      {/* SECTION 1: FULL-SCREEN EDITORIAL HERO */}
      <section className="relative min-h-[88vh] w-full overflow-hidden border-b border-outline flex items-end">
        <img
          src={ASSETS.heroUndergroundFashion}
          alt="Avant-garde fashion editorial figure in structured black wool coat in a rain-slicked concrete alley at night"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface via-surface/65 to-surface/20"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-9 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <span className="inline-block bg-accent text-on-accent px-gutter-sm py-gutter-xs font-label text-label-md uppercase whitespace-nowrap shrink-0">
                Issue 14
              </span>
              <span className="font-mono text-mono-sm text-on-surface uppercase tabular-nums">
                Autumn / Winter 2026
              </span>
            </div>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase text-balance">
              Beyond The Ordinary.
            </h1>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-md lg:pb-gutter-sm">
            <p className="font-body text-body-md text-on-surface text-pretty">
              An independent monograph on underground fashion, experimental
              photography, and nocturnal urban culture.
            </p>
            <div>
              <Link
                to={`/editorial/${coverEssay.slug}`}
                className="inline-flex items-center gap-gutter-sm bg-transparent text-on-surface border-b border-primary pb-gutter-xs uppercase transition-colors duration-state-change ease-state-change hover:border-accent whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-md">Read Cover Essay</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED STORY WITH OVERSIZED OVERLAPPING TYPOGRAPHY */}
      <FeaturedArticle article={featuredMonograph} variant="overlapping" />

      {/* SECTION 3: LATEST STORIES IN ASYMMETRIC MAGAZINE GRID */}
      <section
        ref={latestReveal.ref}
        className={`max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-b border-outline reveal-item ${
          latestReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-section-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            Latest Dispatches
          </h2>
          <Link
            to="/discover"
            className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase border-b border-outline pb-gutter-xs transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Full Archive</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {/* Story 1: Tall 3:4 Portrait spanning 5 cols */}
          <ArticleCard
            article={silverGelatin}
            className="md:col-span-5"
            aspectClass="aspect-[3/4]"
            headlineClass="text-headline-lg-mobile md:text-headline-lg"
            bylineText={`By ${silverGelatin.authorName} — Tokyo`}
          />

          {/* Stories 2, 3 & 4 stacked asymmetrically on right 7 cols */}
          <div className="md:col-span-7 flex flex-col gap-section-sm">
            <Link
              to={`/editorial/${concreteSilk.slug}`}
              className="group border-t border-outline pt-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start"
            >
              <div className="sm:col-span-7 aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <img
                  src={concreteSilk.coverMedia.src}
                  alt={concreteSilk.coverMedia.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant uppercase">
                    <span
                      className="w-1.5 h-1.5 bg-accent inline-block shrink-0"
                      aria-hidden="true"
                    />
                    {concreteSilk.category}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
                    {concreteSilk.date}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface group-hover:text-on-surface-variant transition-colors duration-state-change text-balance">
                  {concreteSilk.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Choreographers reclaiming abandoned transit halls across Berlin.
                </p>
                <span className="font-body text-body-sm text-on-surface-variant pt-gutter-xs">
                  By Elena Vance
                </span>
              </div>
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start">
              <ArticleCard
                article={berlinOuterwear}
                className="sm:col-span-7"
                aspectClass="aspect-[16/9]"
                headlineClass="text-headline-sm"
                showByline={false}
              />
              <ArticleCard
                article={charredMonoliths}
                className="sm:col-span-5"
                aspectClass="aspect-square"
                headlineClass="text-headline-sm"
                showByline={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: EDITORIAL CATEGORY INDEX */}
      <section
        ref={deptReveal.ref}
        className={`max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-b border-outline reveal-item ${
          deptReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-section-sm">
          <span className="font-label text-label-md text-on-surface-variant uppercase">
            Departments
          </span>
        </div>
        <div className="flex flex-col border-t border-outline">
          {DEPARTMENTS.map((dept) => (
            <Link
              key={dept.category}
              to={`/discover?cat=${dept.category}`}
              className="group flex items-baseline justify-between gap-gutter-md py-gutter-lg border-b border-outline hover:bg-surface-container px-gutter-sm transition-colors duration-state-change"
            >
              <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase group-hover:translate-x-2 transition-transform duration-state-change min-w-0">
                {dept.label}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                {dept.countText}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 5: LARGE NEWSLETTER SUBSCRIPTION */}
      <NewsletterSection />
    </>
  );
}
