import { EditorialPlate } from '../components/EditorialPlate';
import { CONTRIBUTORS, PHILOSOPHY_ITEMS } from '../data/editorial';

export function AboutPage() {
  return (
    <>
      {/* OVERSIZED NOIR TYPOGRAPHY & MANIFESTO HEADLINE */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg pt-section-md pb-section-lg border-b border-outline">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-xl">
          <span className="inline-block bg-accent text-on-accent px-gutter-sm py-gutter-xs font-label text-label-md uppercase whitespace-nowrap shrink-0">
            Manifesto
          </span>
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            EST. 2019 — PARIS
          </span>
        </div>

        <div
          className="font-display text-display-xl-mobile md:text-display-xl text-on-surface uppercase tracking-tight mb-gutter-lg"
          aria-hidden="true"
        >
          NOIR
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pt-gutter-xl border-t border-outline">
          <div className="lg:col-span-8">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              We document what others overlook.
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Founded in Paris as an independent quarterly print journal, NOIR
              exists outside commercial advertising cycles. We commission
              unhurried visual essays on underground fashion, experimental
              photography, and nocturnal cultural movements.
            </p>
          </div>
        </div>
      </section>

      {/* LARGE ATMOSPHERIC DARKROOM CONTACT SHEET */}
      <section className="w-full border-b border-outline bg-surface-container">
        <div className="aspect-[16/9] max-h-[75vh] w-full overflow-hidden">
          <EditorialPlate
            media={{
              plate: 'darkroom-sheet',
              alt: 'Darkroom and editorial studio desk with silver gelatin contact sheets',
            }}
          />
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-b border-outline grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4">
          <span className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant uppercase mb-gutter-sm">
            <span className="w-1.5 h-1.5 bg-accent inline-block" aria-hidden="true" />
            Our Philosophy
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            Editorial Discipline
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col border-t border-outline">
          {PHILOSOPHY_ITEMS.map((item) => (
            <div
              key={item.title}
              className="py-gutter-xl border-b border-outline grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
            >
              <h3 className="md:col-span-4 font-headline text-headline-sm text-on-surface uppercase">
                {item.title}
              </h3>
              <p className="md:col-span-8 font-body text-body-md text-on-surface-variant text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CREATIVE CONTRIBUTORS */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg border-b border-outline">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-section-sm">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase">
            Creative Contributors
          </h2>
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            EDITORIAL BOARD — ISSUE 14
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {CONTRIBUTORS.map((person) => (
            <article
              key={person.id}
              className="bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {person.name}
                </h3>
                <p className="font-mono text-mono-sm text-on-surface-variant shrink-0">
                  {person.city}
                </p>
              </header>
              <div className="aspect-[3/4] w-full bg-surface-container-high overflow-hidden">
                <EditorialPlate
                  media={{
                    plate: person.plate,
                    alt: `Editorial index plate for ${person.name}`,
                  }}
                />
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {person.shortBio}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4">
          <span className="font-label text-label-md text-on-surface-variant uppercase block mb-gutter-sm">
            Contact
          </span>
          <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
            Editorial Desk
          </h2>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            Submissions &amp; Press
          </span>
          <a
            href="mailto:editorial@noir-journal.org"
            className="font-body text-body-lg text-on-surface hover:text-on-surface-variant transition-colors"
          >
            editorial@noir-journal.org
          </a>
          <a
            href="mailto:archive@noir-journal.org"
            className="font-body text-body-md text-on-surface-variant hover:text-on-surface transition-colors"
          >
            archive@noir-journal.org
          </a>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            Studios
          </span>
          <p className="font-body text-body-md text-on-surface">
            14 Rue de Belleville, 75020 Paris
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            Torstraße 112, 10119 Berlin
          </p>
        </div>
      </section>
    </>
  );
}
