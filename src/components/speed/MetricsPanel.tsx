import { ParsedMetric } from '@/lib/formatMetrics';
import MetricCard from './MetricCard';

interface Props {
  metrics: ParsedMetric[];
}

export default function MetricsPanel({ metrics }: Props) {
  return (
    <section id="core-metrics" className="scroll-mt-24">
      <h2 className="font-display font-bold text-2xl text-text-primary mb-6">Core Web Vitals & Metrics</h2>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((m, i) => (
          <MetricCard key={m.key} metric={m} index={i} />
        ))}
      </div>
    </section>
  );
}
