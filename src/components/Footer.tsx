import { useState } from 'react';
import { Link } from 'react-router-dom';

const SOCIAL_CHANNELS = [
  { label: 'Instagram', handle: '@noir.journal' },
  { label: 'Are.na', handle: 'are.na/noir-archive' },
  { label: 'Vimeo', handle: 'vimeo.com/noirjournal' },
  { label: 'X', handle: '@noir_journal' },
];

export function Footer() {
  const [notice, setNotice] = useState<string | null>(null);

  const handleSocialClick = async (label: string, handle: string) => {
    try {
      await navigator.clipboard?.writeText(handle);
      setNotice(`${label.toUpperCase()} — ${handle.toUpperCase()} COPIED`);
    } catch {
      setNotice(`${label.toUpperCase()} — ${handle.toUpperCase()}`);
    }
    window.setTimeout(() => setNotice(null), 2600);
  };

  return (
    <footer className="bg-surface border-t border-outline">
      <div className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <Link
            to="/"
            className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase w-fit"
          >
            NOIR
          </Link>
          <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
            Independent publication dedicated to underground fashion,
            contemporary culture, experimental photography, and emerging artists.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-variant uppercase">
            Index
          </span>
          <Link
            to="/"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors"
          >
            Home
          </Link>
          <Link
            to="/discover"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors"
          >
            Discover Archive
          </Link>
          <Link
            to="/about"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors"
          >
            About &amp; Manifesto
          </Link>
          <Link
            to="/search"
            className="font-body text-body-sm text-on-surface hover:text-on-surface-variant transition-colors"
          >
            Search
          </Link>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-on-surface-variant uppercase">
            Social
          </span>
          <div className="flex flex-wrap gap-gutter-lg">
            {SOCIAL_CHANNELS.map((channel) => (
              <button
                key={channel.label}
                type="button"
                onClick={() => handleSocialClick(channel.label, channel.handle)}
                className="font-mono text-mono-sm text-on-surface hover:text-on-surface-variant uppercase transition-colors"
              >
                {channel.label}
              </button>
            ))}
          </div>
          {notice && (
            <span
              role="status"
              aria-live="polite"
              className="font-mono text-label-sm text-accent uppercase pt-gutter-xs"
            >
              {notice}
            </span>
          )}
          <span className="font-mono text-label-sm text-on-surface-variant pt-gutter-md tabular-nums">
            © 2026 NOIR PUBLICATION — ALL RIGHTS RESERVED
          </span>
        </div>
      </div>
    </footer>
  );
}
