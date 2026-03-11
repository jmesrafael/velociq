import { thresholds, MetricKey, MetricStatus } from '@/constants/metricThresholds';

/** Get status for a metric value */
export function getMetricStatus(key: MetricKey, value: number): MetricStatus {
  const t = thresholds[key];
  if (value <= t.good) return 'good';
  if (value <= t.poor) return 'needs-improvement';
  return 'poor';
}

/** Format a metric value for display */
export function formatMetricValue(key: MetricKey, value: number): string {
  if (key === 'cls') return value.toFixed(2);
  if (value >= 1000) return (value / 1000).toFixed(1) + 's';
  return Math.round(value) + 'ms';
}

/** Parse display value from PSI API to numeric ms/unit */
export function parseDisplayValue(displayValue: string): number {
  if (!displayValue) return 0;
  const cleaned = displayValue.replace(/,/g, '').trim();
  if (cleaned.endsWith('s') && !cleaned.endsWith('ms')) {
    return parseFloat(cleaned) * 1000;
  }
  if (cleaned.endsWith('ms')) {
    return parseFloat(cleaned);
  }
  return parseFloat(cleaned);
}

/** Get score label */
export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Good';
  if (score >= 50) return 'Needs Improvement';
  return 'Poor';
}

/** Get score color class */
export function getScoreColorClass(score: number): string {
  if (score >= 90) return 'text-accent-green';
  if (score >= 50) return 'text-warning';
  return 'text-danger';
}

/** Get percentile text */
export function getFasterThanPercent(score: number): string {
  return `Faster than ${Math.min(score, 99)}% of websites`;
}

export interface ParsedMetric {
  key: MetricKey;
  abbr: string;
  label: string;
  value: number;
  displayValue: string;
  status: MetricStatus;
  description: string;
  cwv: boolean;
}

export interface ParsedRecommendation {
  id: string;
  title: string;
  description: string;
  savingsMs: number;
  difficulty: 'quick-win' | 'moderate' | 'needs-developer';
  scoreImpact: string;
}

export interface ParsedResult {
  score: number;
  metrics: ParsedMetric[];
  recommendations: ParsedRecommendation[];
  url: string;
  device: 'mobile' | 'desktop';
  timestamp: string;
}

/** Parse full PSI response into our data model */
export function parsePSIResponse(data: any, device: 'mobile' | 'desktop'): ParsedResult {
  const lr = data.lighthouseResult;
  const score = Math.round((lr.categories.performance.score || 0) * 100);

  const auditMap: Record<string, string> = {
    'first-contentful-paint': 'fcp',
    'largest-contentful-paint': 'lcp',
    'total-blocking-time': 'tbt',
    'cumulative-layout-shift': 'cls',
    'speed-index': 'si',
    'server-response-time': 'ttfb',
  };

  const metrics: ParsedMetric[] = Object.entries(auditMap).map(([auditId, key]) => {
    const audit = lr.audits[auditId];
    const metricKey = key as MetricKey;
    const t = thresholds[metricKey];
    const rawValue = audit?.numericValue ?? parseDisplayValue(audit?.displayValue || '0');
    return {
      key: metricKey,
      abbr: t.abbr,
      label: t.label,
      value: rawValue,
      displayValue: formatMetricValue(metricKey, rawValue),
      status: getMetricStatus(metricKey, rawValue),
      description: t.description,
      cwv: t.cwv,
    };
  });

  // Extract opportunities as recommendations
  const opportunities = Object.values(lr.audits)
    .filter((a: any) => a.details?.type === 'opportunity' && (a.details?.overallSavingsMs ?? 0) > 0)
    .sort((a: any, b: any) => (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0))
    .slice(0, 10);

  const recommendations: ParsedRecommendation[] = opportunities.map((a: any, i: number) => {
    const savings = a.details?.overallSavingsMs ?? 0;
    const impact = savings > 1000 ? Math.round(savings / 100) : Math.round(savings / 150);
    const minImpact = Math.max(1, impact - 3);
    const maxImpact = impact + 3;
    return {
      id: a.id || `rec-${i}`,
      title: a.title || 'Optimization opportunity',
      description: a.description || '',
      savingsMs: savings,
      difficulty: savings > 2000 ? 'needs-developer' as const : savings > 500 ? 'moderate' as const : 'quick-win' as const,
      scoreImpact: `+${minImpact} to +${maxImpact} pts`,
    };
  });

  return {
    score,
    metrics,
    recommendations,
    url: data.id || '',
    device,
    timestamp: new Date().toISOString(),
  };
}
