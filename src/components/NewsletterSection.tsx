import { type FormEvent, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const STORAGE_KEY = 'noir_newsletter_email';

export function NewsletterSection() {
  const { ref, visible } = useReveal();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'error' | 'success';
    message: string;
  }>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {
          type: 'success',
          message: `CONFIRMED — ${saved.toUpperCase()}`,
        };
      }
    } catch {
      // Ignore storage access issues
    }
    return { type: 'idle', message: '' };
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'ENTER A VALID EMAIL ADDRESS',
      });
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage access issues
    }

    setStatus({
      type: 'success',
      message: `CONFIRMED — ${trimmed.toUpperCase()}`,
    });
    setEmail('');
  };

  return (
    <section
      ref={ref}
      className={`bg-surface-container border-b border-outline reveal-item ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <span className="inline-flex items-center gap-gutter-sm font-label text-label-md text-on-surface-variant uppercase">
            <span className="w-1.5 h-1.5 bg-accent inline-block" aria-hidden="true" />
            Print &amp; Digital Dispatch
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
            Receive the Unseen.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Quarterly print editions, private gallery previews, and unredacted
            photographic essays delivered without noise.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-5 flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant uppercase">
              Email Address
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.type === 'error') {
                  setStatus({ type: 'idle', message: '' });
                }
              }}
              placeholder="reader@noir-journal.org"
              autoComplete="email"
              className="w-full bg-transparent border-0 border-b border-outline px-0 py-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-0 transition-colors"
            />
          </label>
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
            <button
              type="submit"
              className="inline-flex items-center justify-center bg-primary text-on-primary px-gutter-xl py-gutter-md uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-on-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Subscribe</span>
            </button>
            {status.message && (
              <span
                role="status"
                aria-live="polite"
                className={`font-mono text-mono-sm ${
                  status.type === 'error'
                    ? 'text-error'
                    : 'text-on-surface-variant'
                }`}
              >
                {status.message}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
