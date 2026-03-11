/** Official Google PageSpeed thresholds */
export const thresholds = {
  lcp: { good: 2500, poor: 4000, unit: 'ms', label: 'Largest Contentful Paint', abbr: 'LCP', cwv: true, description: 'Time for main content to load' },
  fcp: { good: 1800, poor: 3000, unit: 'ms', label: 'First Contentful Paint', abbr: 'FCP', cwv: false, description: 'Time to first visible content' },
  tbt: { good: 200, poor: 600, unit: 'ms', label: 'Total Blocking Time', abbr: 'TBT', cwv: false, description: 'Time the main thread was blocked' },
  cls: { good: 0.1, poor: 0.25, unit: '', label: 'Cumulative Layout Shift', abbr: 'CLS', cwv: true, description: 'Visual stability of the page' },
  ttfb: { good: 800, poor: 1800, unit: 'ms', label: 'Time to First Byte', abbr: 'TTFB', cwv: false, description: 'Server response time' },
  si: { good: 3400, poor: 5800, unit: 'ms', label: 'Speed Index', abbr: 'SI', cwv: false, description: 'How quickly content is visually populated' },
} as const;

export type MetricKey = keyof typeof thresholds;
export type MetricStatus = 'good' | 'needs-improvement' | 'poor';
