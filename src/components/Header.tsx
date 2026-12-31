import { Menu, Search } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

interface HeaderProps {
  onOpenMenu: () => void;
  menuOpen: boolean;
  readingProgress?: number;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Discover', to: '/discover' },
  { label: 'Editorial', to: '/editorial' },
  { label: 'About', to: '/about' },
];

export function Header({
  onOpenMenu,
  menuOpen,
  readingProgress = 0,
}: HeaderProps) {
  const location = useLocation();
  const isSearchActive = location.pathname.startsWith('/search');

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline">
      <div className="max-w-[1440px] mx-auto px-page-margin lg:px-page-margin-lg h-16 flex items-center justify-between gap-gutter-lg">
        <Link
          to="/"
          className="font-display text-headline-md text-on-surface tracking-tight uppercase whitespace-nowrap shrink-0"
        >
          NOIR
        </Link>

        <nav
          className="hidden md:flex items-center gap-gutter-xl"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const active =
                  isActive ||
                  (item.to === '/editorial' &&
                    location.pathname.startsWith('/editorial'));
                return active
                  ? 'inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface uppercase border-b border-accent pb-gutter-xs whitespace-nowrap shrink-0'
                  : 'font-label text-label-md text-on-surface-variant hover:text-on-surface uppercase transition-colors duration-state-change pb-gutter-xs border-b border-transparent whitespace-nowrap shrink-0';
              }}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/search"
            aria-label="Search archive"
            className={`inline-flex items-center justify-center w-10 h-10 transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary ${
              isSearchActive
                ? 'bg-surface-container text-on-surface border border-accent'
                : 'bg-transparent text-on-surface border border-transparent hover:border-outline'
            }`}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </Link>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="editorial-drawer"
            className="inline-flex items-center justify-center w-10 h-10 bg-transparent text-on-surface border border-transparent transition-colors duration-state-change ease-state-change hover:border-outline focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
          >
            <Menu className="w-[20px] h-[20px]" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {readingProgress > 0 && (
        <div
          aria-hidden="true"
          className="h-[2px] bg-accent origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, readingProgress))})` }}
        />
      )}
    </header>
  );
}
