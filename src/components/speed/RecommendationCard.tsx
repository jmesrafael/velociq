import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ParsedRecommendation } from '@/lib/formatMetrics';

interface Props {
  recommendation: ParsedRecommendation;
  index: number;
  locked?: boolean;
}

const borderColors = {
  'needs-developer': 'border-l-danger',
  'moderate': 'border-l-warning',
  'quick-win': 'border-l-accent-green',
};

const difficultyLabels = {
  'quick-win': '🟢 Quick Win',
  'moderate': '🟡 Moderate',
  'needs-developer': '🔴 Needs Developer',
};

export default function RecommendationCard({ recommendation, index, locked }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (locked) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08 }}
        className="glass-card p-5 border-l-4 border-l-border relative overflow-hidden"
      >
        <div className="blur-sm pointer-events-none">
          <p className="font-body font-medium text-text-primary">Additional optimization found</p>
          <p className="font-body text-sm text-text-secondary mt-1">More details available in the full report</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      onClick={() => setExpanded(!expanded)}
      className={`glass-card p-5 border-l-4 ${borderColors[recommendation.difficulty]} cursor-pointer`}
    >
      <div className="flex items-start justify-between">
        <p className="font-body font-medium text-sm text-text-primary pr-4">{recommendation.title}</p>
        <ChevronDown className={`w-4 h-4 text-text-secondary shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="font-body text-xs text-text-secondary mt-3"
              dangerouslySetInnerHTML={{ __html: recommendation.description.replace(/<[^>]*>/g, '') }} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mt-3">
        <span className="font-body text-xs">{difficultyLabels[recommendation.difficulty]}</span>
        <span className="font-mono text-xs font-semibold text-accent-green">{recommendation.scoreImpact}</span>
      </div>
    </motion.div>
  );
}
