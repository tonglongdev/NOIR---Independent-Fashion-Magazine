import { X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

interface EditorialDrawerProps {
  open: boolean;
  onClose: () => void;
}

const DRAWER_LINKS = [
  { label: '01. Home', to: '/' },
  { label: '02. Discover Archive', to: '/discover' },
  { label: '03. Feature Essay', to: '/editorial' },
  { label: '04. About & Manifesto', to: '/about' },
  { label: '05. Search', to: '/search' },
];

export function EditorialDrawer({ open, onClose }: EditorialDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="editorial-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 bg-surface text-on-surface flex flex-col justify-between p-page-margin lg:p-page-margin-lg"
    >
      <div className="flex items-center justify-between border-b border-outline pb-gutter-md">
        <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
          NOIR — INDEX
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex items-center justify-center w-10 h-10 border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>
      </div>

      <nav className="flex flex-col gap-gutter-md my-auto" aria-label="Full Menu">
        {DRAWER_LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className="font-display text-display-md-mobile md:text-display-lg text-on-surface hover:text-on-surface-variant transition-colors duration-state-change"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline pt-gutter-md">
        <span className="font-mono text-mono-sm text-on-surface-variant">
          PARIS / BERLIN / TOKYO
        </span>
        <span className="font-mono text-mono-sm text-on-surface-variant">
          ISSUE 14 — AUTUMN / WINTER
        </span>
      </div>
    </div>
  );
}
