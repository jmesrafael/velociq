import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import PageWrapper from '@/components/layout/PageWrapper';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  const location = useLocation();
  useEffect(() => {
    console.error("404 Error:", location.pathname);
  }, [location.pathname]);

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" />
          <h1 className="font-display font-bold text-3xl text-text-primary mb-2">404</h1>
          <p className="font-body text-sm text-text-secondary mb-6">Page not found.</p>
          <Link to="/"
            className="inline-block font-display font-bold text-sm tracking-[0.04em] px-6 py-3 rounded-[10px] bg-accent-green text-primary-foreground hover:scale-[1.03] active:scale-[0.98] transition-all">
            Go Home
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
