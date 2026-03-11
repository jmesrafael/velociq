import { Zap } from 'lucide-react';

const footerLinks = {
  Product: ['Speed Test', 'Core Web Vitals', 'PDF Reports'],
  Company: ['About', 'Blog', 'Contact'],
  Legal: ['Privacy', 'Terms'],
};

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-accent-green" />
            <span className="font-display font-bold text-lg text-accent-green">VelocIQ</span>
          </div>
          <p className="font-body text-sm text-text-secondary max-w-[200px]">
            Performance diagnostics for the speed-obsessed.
          </p>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="font-body font-medium text-sm text-text-primary mb-4">{heading}</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link}>
                  <span className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="font-body text-xs text-text-secondary">© {new Date().getFullYear()} VelocIQ. All rights reserved.</p>
        <p className="font-body text-xs text-text-secondary">Built for performance-obsessed teams</p>
      </div>
    </footer>
  );
}
