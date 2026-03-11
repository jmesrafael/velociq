import { motion, AnimatePresence } from 'framer-motion';
import { TestStage } from '@/hooks/useSpeedTest';

interface Props {
  stage: TestStage;
}

const stages: { key: TestStage; label: string }[] = [
  { key: 'connecting', label: 'Connecting to server...' },
  { key: 'loading', label: 'Loading page...' },
  { key: 'analyzing', label: 'Running analysis...' },
  { key: 'building', label: 'Building your report...' },
];

export default function LoadingScreen({ stage }: Props) {
  const stageIndex = stages.findIndex(s => s.key === stage);
  const progress = Math.min(((stageIndex + 1) / stages.length) * 100, 95);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center" style={{ background: 'hsl(var(--color-bg-base))' }}>
      {/* Razor-thin progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-border">
        <motion.div
          className="h-full bg-accent-green"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 4, ease: 'easeOut' }}
        />
      </div>

      {/* Stage labels */}
      <div className="space-y-4 text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-sm text-text-secondary"
          >
            {stages.find(s => s.key === stage)?.label || 'Preparing...'}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
