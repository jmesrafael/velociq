import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (email: string) => void;
}

export default function EmailCaptureModal({ isOpen, onClose, onSubmit }: Props) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email');
      return;
    }
    onSubmit(email);
    setSent(true);
    setTimeout(() => { onClose(); setSent(false); setEmail(''); }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'hsla(216, 31%, 5%, 0.85)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={e => e.stopPropagation()}
            className="glass-card p-8 max-w-md w-full relative"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-text-primary">
              <X className="w-5 h-5" />
            </button>

            {sent ? (
              <div className="text-center py-4">
                <CheckCircle className="w-10 h-10 text-accent-green mx-auto mb-3" />
                <p className="font-body text-sm text-text-primary">Report sent! Check your inbox.</p>
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-xl text-text-primary mb-2">Get Your Full Speed Report</h3>
                <p className="font-body text-sm text-text-secondary mb-6">
                  Enter your email to unlock all issues and download your PDF report.
                </p>
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError(''); }}
                    placeholder="you@example.com"
                    className="w-full py-4 px-5 rounded-xl font-body text-sm text-text-primary placeholder:text-text-secondary outline-none transition-all duration-200 focus:shadow-[0_0_0_3px_hsla(153,100%,50%,0.1)]"
                    style={{ background: 'hsl(var(--color-bg-surface1))', border: '1px solid hsl(var(--color-border))' }}
                  />
                  {error && <p className="text-danger text-xs font-body mt-2">{error}</p>}
                  <button type="submit"
                    className="mt-4 w-full font-display font-bold text-sm tracking-[0.04em] py-3.5 rounded-[10px] bg-accent-green text-primary-foreground hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Send My Report
                  </button>
                </form>
                <p className="font-body text-xs text-text-secondary text-center mt-3">No spam. Unsubscribe anytime.</p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
