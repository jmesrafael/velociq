import { Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border" style={{
      background: 'hsla(216, 31%, 5%, 0.9)',
      backdropFilter: 'blur(12px)',
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent-green" />
          <span className="font-display font-bold text-[22px] text-accent-green tracking-tight">VelocIQ</span>
        </Link>

        {/* Center nav — hidden on mobile per design brief */}
        <div className="hidden md:flex items-center gap-8">
          {isHome && navLinks.map(link => (
            <a key={link.label} href={link.href}
              className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-200">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <Link to="/"
          className="font-display font-bold text-sm tracking-[0.04em] px-5 py-2.5 rounded-[10px] bg-accent-green text-primary-foreground hover:scale-[1.03] active:scale-[0.98] transition-all duration-150"
          style={{ boxShadow: '0 0 20px hsla(153, 100%, 50%, 0.15)' }}>
          Try Free
        </Link>
      </div>
    </nav>
  );
}
