import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Lock } from 'lucide-react';

interface Props {
  onSubmit: (url: string) => void;
  loading?: boolean;
}

export default function UrlInputForm({ onSubmit, loading }: Props) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }
    setError('');
    onSubmit(url);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl">
      <div className="relative">
        <div className="flex items-center rounded-xl overflow-hidden transition-all duration-200 focus-within:shadow-[0_0_0_3px_hsla(153,100%,50%,0.1)]"
          style={{
            background: 'hsl(var(--color-bg-surface1))',
            border: '1px solid hsl(var(--color-border))',
          }}>
          <span className="pl-5 font-mono text-sm text-accent-green select-none">https://</span>
          <input
            type="text"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError(''); }}
            placeholder="Enter your website URL..."
            className="flex-1 bg-transparent py-[18px] px-2 pr-4 font-body text-text-primary placeholder:text-text-secondary outline-none text-sm"
            disabled={loading}
          />
        </div>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
            className="text-danger text-xs font-body mt-2">{error}</motion.p>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 w-full sm:w-auto font-display font-bold text-sm tracking-[0.04em] px-7 py-3.5 rounded-[10px] bg-accent-green text-primary-foreground disabled:opacity-50 flex items-center justify-center gap-2 transition-shadow duration-150"
        style={{ boxShadow: '0 0 30px hsla(153, 100%, 50%, 0.2)' }}
      >
        {loading ? 'Analyzing...' : 'Check Speed'}
        {!loading && <ArrowRight className="w-4 h-4" />}
      </motion.button>

      <p className="mt-3 flex items-center gap-1.5 font-body text-xs text-text-secondary">
        <Lock className="w-3 h-3" /> Free · No account required · Results in ~20 seconds
      </p>
    </form>
  );
}
