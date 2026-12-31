import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { EditorialPlate } from '../components/EditorialPlate';
import {
  ARTICLES,
  getArticleBySlug,
  getContributorById,
} from '../data/editorial';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const author = getContributorById(article.authorId);

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);
  const [firstPara, secondPara, ...remainingParas] = article.paragraphs;

  return (
    <>
      <article>
        {/* ARTICLE HEADER */}
        <header className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pt-section-md pb-gutter-xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-on-surface-variant uppercase mb-gutter-xl"
          >
            <Link to="/" className="hover:text-on-surface transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              to="/discover"
              className="hover:text-on-surface transition-colors"
            >
              Discover
            </Link>
            <span>/</span>
            <Link
              to={`/discover?cat=${article.category}`}
              className="text-on-surface hover:text-accent transition-colors"
            >
              {article.category}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md mb-gutter-lg">
            <span className="inline-block bg-accent text-on-accent px-gutter-sm py-gutter-xs font-label text-label-md uppercase whitespace-nowrap shrink-0">
              {article.categoryLabel}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {article.publishedLabel}
            </span>
          </div>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase text-balance mb-gutter-xl">
            {article.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg border-t border-outline pt-gutter-md items-center">
            <div className="md:col-span-6">
              <span className="font-mono text-mono-sm text-on-surface uppercase block">
                Words by {article.authorName}
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant block">
                Photography by {article.photographerName}
              </span>
            </div>
            <div className="md:col-span-6 md:text-right">
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums uppercase">
                {article.location} — {article.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* CINEMATIC FULL-WIDTH COVER PHOTOGRAPH */}
        <figure className="w-full border-t border-b border-outline bg-surface-container">
          <div className="aspect-[16/9] max-h-[82vh] w-full overflow-hidden">
            <EditorialPlate media={article.coverMedia} priority />
          </div>
          {article.coverMedia.caption && (
            <figcaption className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-gutter-md font-mono text-label-sm text-on-surface-variant uppercase">
              {article.coverMedia.caption}
            </figcaption>
          )}
        </figure>

        {/* ARTICLE BODY & PULL QUOTE */}
        <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <aside className="lg:col-span-3 flex flex-col gap-gutter-md">
            <div className="border-t border-outline pt-gutter-md">
              <span className="font-label text-label-md text-on-surface-variant uppercase block mb-gutter-xs">
                Issue Note
              </span>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {article.issueNote}
              </p>
            </div>
          </aside>

          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            {firstPara && (
              <p className="drop-cap font-body text-body-lg text-on-surface max-w-prose text-pretty">
                {firstPara}
              </p>
            )}

            {secondPara && (
              <p className="font-body text-body-lg text-on-surface text-pretty max-w-prose">
                {secondPara}
              </p>
            )}

            <blockquote className="my-gutter-lg py-gutter-xl border-t border-b border-outline">
              <div className="w-12 h-0.5 bg-accent mb-gutter-md" aria-hidden="true" />
              <p className="font-display italic text-display-md-mobile md:text-display-md text-on-surface text-balance">
                {article.pullQuote.text}
              </p>
              <footer className="mt-gutter-md font-mono text-mono-sm text-on-surface-variant uppercase">
                {article.pullQuote.attribution}
              </footer>
            </blockquote>

            {remainingParas.map((para, index) => (
              <p
                key={index}
                className="font-body text-body-lg text-on-surface text-pretty max-w-prose"
              >
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* EDITORIAL PHOTOGRAPHY DIPTYCH */}
        <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pb-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-end">
          <figure className="md:col-span-7">
            <div className="aspect-[4/3] w-full bg-surface-container overflow-hidden border border-outline">
              <EditorialPlate media={article.diptychLeft} />
            </div>
            {article.diptychLeft.caption && (
              <figcaption className="pt-gutter-sm font-mono text-label-sm text-on-surface-variant uppercase">
                {article.diptychLeft.caption}
              </figcaption>
            )}
          </figure>
          <figure className="md:col-span-5">
            <div className="aspect-[3/4] w-full bg-surface-container overflow-hidden border border-outline">
              <EditorialPlate media={article.diptychRight} />
            </div>
            {article.diptychRight.caption && (
              <figcaption className="pt-gutter-sm font-mono text-label-sm text-on-surface-variant uppercase">
                {article.diptychRight.caption}
              </figcaption>
            )}
          </figure>
        </section>

        {/* AUTHOR PROFILE */}
        <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pb-section-lg">
          <div className="bg-surface-container border border-outline p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-2 aspect-[3/4] w-full max-w-[160px] bg-surface-container-high overflow-hidden">
              <EditorialPlate
                media={{
                  plate: author.plate,
                  alt: `Editorial plate for ${author.name}`,
                }}
              />
            </div>
            <div className="md:col-span-10 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                About the Author
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                {author.name}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {author.bio}
              </p>
            </div>
          </div>
        </section>
      </article>

      {/* RELATED STORIES */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-t border-outline">
        <div className="flex items-end justify-between gap-gutter-md mb-section-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            Related Essays
          </h2>
          <Link
            to="/discover"
            className="font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase border-b border-outline pb-gutter-xs transition-colors whitespace-nowrap shrink-0"
          >
            All Stories
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {related[0] && (
            <ArticleCard
              article={related[0]}
              className="md:col-span-5"
              aspectClass="aspect-[3/4]"
              headlineClass="text-headline-md"
              showByline={false}
              showDate={false}
            />
          )}
          {related[1] && (
            <ArticleCard
              article={related[1]}
              className="md:col-span-7"
              aspectClass="aspect-[16/9]"
              headlineClass="text-headline-md"
              showByline={false}
              showDate={false}
            />
          )}
        </div>
      </section>
    </>
  );
}
