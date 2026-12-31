import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { EditorialDrawer } from '../components/EditorialDrawer';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { NoirCursor } from '../components/NoirCursor';

export function EditorialLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const location = useLocation();
  const isArticle = location.pathname.startsWith('/editorial');

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isArticle) {
      setReadingProgress(0);
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isArticle, location.pathname]);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <NoirCursor />
      <Header
        onOpenMenu={() => setDrawerOpen(true)}
        menuOpen={drawerOpen}
        readingProgress={readingProgress}
      />
      <EditorialDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main className="flex-1 min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
