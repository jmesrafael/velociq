import { parsePSIResponse, ParsedResult } from './formatMetrics';

const PSI_BASE = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

/** Run PageSpeed Insights for a single strategy */
async function fetchPSI(url: string, strategy: 'mobile' | 'desktop'): Promise<any> {
  const params = new URLSearchParams({ url, strategy });
  const apiKey = import.meta.env.VITE_PSI_API_KEY;
  if (apiKey) params.set('key', apiKey);

  const response = await fetch(`${PSI_BASE}?${params}`);
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${response.status}`);
  }
  return response.json();
}

export interface SpeedTestResult {
  mobile: ParsedResult;
  desktop: ParsedResult;
  rawMobile: any;
  rawDesktop: any;
  testId: string;
}

/** Run both mobile and desktop tests simultaneously */
export async function runSpeedTest(url: string): Promise<SpeedTestResult> {
  const [rawMobile, rawDesktop] = await Promise.all([
    fetchPSI(url, 'mobile'),
    fetchPSI(url, 'desktop'),
  ]);

  const mobile = parsePSIResponse(rawMobile, 'mobile');
  const desktop = parsePSIResponse(rawDesktop, 'desktop');
  const testId = crypto.randomUUID();

  return { mobile, desktop, rawMobile, rawDesktop, testId };
}

/** Validate and normalize a URL */
export function normalizeUrl(input: string): string | null {
  let url = input.trim();
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('.')) return null;
    return parsed.href;
  } catch {
    return null;
  }
}
