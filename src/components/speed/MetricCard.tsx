import { motion } from 'framer-motion';
import { ParsedMetric } from '@/lib/formatMetrics';

interface Props {
  metric: ParsedMetric;
  index: number;
}

const statusColors = {
  'good': 'border-accent-green',
  'needs-improvement': 'border-warning',
  'poor': 'border-danger',
};

const statusBadgeClass = {
  'good': 'badge-good',
  'needs-improvement': 'badge-warning',
  'poor': 'badge-poor',
};

export default function MetricCard({ metric, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -2 }}
      className={`glass-card p-5 border-t-2 ${statusColors[metric.status]}`}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="font-display font-bold text-lg text-text-primary">{metric.abbr}</span>
        {metric.cwv && (
          <span className="text-[10px] font-body font-medium px-1.5 py-0.5 rounded bg-accent-green/10 text-accent-green border border-accent-green/20">
            Core Web Vital
          </span>
        )}
      </div>
      <p className="font-body text-xs text-text-secondary mb-3">{metric.label}</p>
      <p className="font-mono font-semibold text-2xl text-accent-blue mb-2">{metric.displayValue}</p>
      <span className={`inline-block text-xs font-body font-medium px-3 py-1 rounded-full ${statusBadgeClass[metric.status]}`}>
        {metric.status === 'good' ? 'Good' : metric.status === 'needs-improvement' ? 'Needs Improvement' : 'Poor'}
      </span>
      <p className="font-body text-xs text-text-secondary mt-3">{metric.description}</p>
    </motion.div>
  );
}
