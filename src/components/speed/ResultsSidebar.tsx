import { motion } from 'framer-motion';
import { Clock, RotateCcw, Download } from 'lucide-react';

interface Props {
  url: string;
  timestamp: string;
  onRetest: () => void;
  onDownload: () => void;
  activeSection?: string;
}

const sections = [
  { id: 'score-overview', label: 'Score Overview' },
  { id: 'core-metrics', label: 'Core Metrics' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'resources', label: 'Resource Summary', coming: false },
  { id: 'diagnostics', label: 'Diagnostics', coming: true },
];

export default function ResultsSidebar({ url, timestamp, onRetest, onDownload, activeSection }: Props) {
  const truncatedUrl = url.length > 30 ? url.slice(0, 30) + '...' : url;
  const date = new Date(timestamp);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-[220px] shrink-0 hidden lg:block sticky top-20 h-fit"
    >
      <div className="glass-card p-4 space-y-4">
        <div>
          <p className="font-mono text-xs text-accent-green truncate" title={url}>{truncatedUrl}</p>
          <p className="font-body text-xs text-text-secondary mt-1 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>

        <nav className="space-y-1">
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`}
              className={`block font-body text-xs py-1.5 px-2 rounded transition-colors ${
                s.coming ? 'text-text-secondary/40 cursor-not-allowed' :
                activeSection === s.id ? 'text-accent-green bg-accent-green/5' :
                'text-text-secondary hover:text-text-primary'
              }`}>
              {s.label}
              {s.coming && <span className="ml-1 text-[10px] opacity-50">Soon</span>}
            </a>
          ))}
        </nav>

        <div className="space-y-2 pt-2 border-t border-border">
          <button onClick={onRetest}
            className="w-full flex items-center justify-center gap-2 font-body text-xs py-2 px-3 rounded-lg border border-accent-green/30 text-accent-green hover:bg-accent-green/5 transition-colors">
            <RotateCcw className="w-3 h-3" /> Re-Test
          </button>
          <button onClick={onDownload}
            className="w-full flex items-center justify-center gap-2 font-display font-bold text-xs tracking-[0.04em] py-2 px-3 rounded-lg bg-accent-green text-primary-foreground hover:scale-[1.02] active:scale-[0.98] transition-all">
            <Download className="w-3 h-3" /> Download Report
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
