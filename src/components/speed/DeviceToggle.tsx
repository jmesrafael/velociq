import { motion } from 'framer-motion';
import { Smartphone, Monitor } from 'lucide-react';

interface Props {
  device: 'mobile' | 'desktop';
  onToggle: (d: 'mobile' | 'desktop') => void;
}

export default function DeviceToggle({ device, onToggle }: Props) {
  return (
    <div>
      <div className="inline-flex rounded-xl p-1" style={{ background: 'hsl(var(--color-bg-surface1))', border: '1px solid hsl(var(--color-border))' }}>
        {(['mobile', 'desktop'] as const).map(d => (
          <button key={d} onClick={() => onToggle(d)}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body transition-colors ${device === d ? 'text-primary-foreground' : 'text-text-secondary hover:text-text-primary'}`}>
            {device === d && (
              <motion.div layoutId="device-pill" className="absolute inset-0 rounded-lg bg-accent-green"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {d === 'mobile' ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
              {d === 'mobile' ? 'Mobile' : 'Desktop'}
            </span>
          </button>
        ))}
      </div>
      <p className="font-body text-xs text-text-secondary mt-2">
        Mobile score shown by default — Google's primary ranking signal
      </p>
    </div>
  );
}
