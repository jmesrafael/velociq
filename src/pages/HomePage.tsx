import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '@/components/layout/PageWrapper';
import HeroSection from '@/components/home/HeroSection';
import HowItWorks from '@/components/home/HowItWorks';
import FeatureHighlights from '@/components/home/FeatureHighlights';
import FinalCTASection from '@/components/home/FinalCTASection';
import LoadingScreen from '@/components/speed/LoadingScreen';
import { useSpeedTest } from '@/hooks/useSpeedTest';

export default function HomePage() {
  const navigate = useNavigate();
  const { stage, runTest } = useSpeedTest();
  const isLoading = stage !== 'idle' && stage !== 'done' && stage !== 'error';

  const handleSubmit = useCallback(async (url: string) => {
    const result = await runTest(url);
    if (result) {
      navigate(`/results/${result.testId}`);
    }
  }, [runTest, navigate]);

  return (
    <>
      {isLoading && <LoadingScreen stage={stage} />}
      <PageWrapper>
        <HeroSection onSubmit={handleSubmit} loading={isLoading} />
        <HowItWorks />
        <FeatureHighlights />
        <FinalCTASection onSubmit={handleSubmit} loading={isLoading} />
      </PageWrapper>
    </>
  );
}
