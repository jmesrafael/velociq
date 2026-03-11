import { useState, useCallback } from 'react';
import { runSpeedTest, normalizeUrl, SpeedTestResult } from '@/lib/pagespeedApi';

export type TestStage = 'idle' | 'connecting' | 'loading' | 'analyzing' | 'building' | 'done' | 'error';

export function useSpeedTest() {
  const [result, setResult] = useState<SpeedTestResult | null>(null);
  const [stage, setStage] = useState<TestStage>('idle');
  const [error, setError] = useState<string | null>(null);

  const runTest = useCallback(async (rawUrl: string) => {
    const url = normalizeUrl(rawUrl);
    if (!url) {
      setError('Please enter a valid URL');
      return null;
    }

    setError(null);
    setResult(null);

    // Staged loading sequence
    setStage('connecting');
    const stageTimer1 = setTimeout(() => setStage('loading'), 4500);
    const stageTimer2 = setTimeout(() => setStage('analyzing'), 9000);
    const stageTimer3 = setTimeout(() => setStage('building'), 13500);

    try {
      const data = await runSpeedTest(url);
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      clearTimeout(stageTimer3);
      setResult(data);
      setStage('done');

      // Persist to localStorage
      const stored = JSON.parse(localStorage.getItem('velociq_results') || '[]');
      stored.unshift({ ...data, id: data.testId, createdAt: new Date().toISOString() });
      localStorage.setItem('velociq_results', JSON.stringify(stored.slice(0, 50)));

      return data;
    } catch (err: any) {
      clearTimeout(stageTimer1);
      clearTimeout(stageTimer2);
      clearTimeout(stageTimer3);
      setError(err.message || 'Failed to analyze URL');
      setStage('error');
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setStage('idle');
    setResult(null);
    setError(null);
  }, []);

  return { result, stage, error, runTest, reset };
}
