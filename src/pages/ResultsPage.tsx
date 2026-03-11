import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Share2, RotateCcw, Download, AlertTriangle } from 'lucide-react';
import PageWrapper from '@/components/layout/PageWrapper';
import ScoreGauge from '@/components/speed/ScoreGauge';
import MetricsPanel from '@/components/speed/MetricsPanel';
import RecommendationsPanel from '@/components/speed/RecommendationsPanel';
import DeviceToggle from '@/components/speed/DeviceToggle';
import ResultsSidebar from '@/components/speed/ResultsSidebar';
import EmailCaptureModal from '@/components/report/EmailCaptureModal';
import LoadingScreen from '@/components/speed/LoadingScreen';
import { useDeviceToggle } from '@/hooks/useDeviceToggle';
import { useSpeedTest } from '@/hooks/useSpeedTest';
import { getScoreLabel, getScoreColorClass, getFasterThanPercent } from '@/lib/formatMetrics';
import { generatePdfReport } from '@/lib/generatePdf';
import { SpeedTestResult } from '@/lib/pagespeedApi';

export default function ResultsPage() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { device, setDevice } = useDeviceToggle();
  const { stage, runTest } = useSpeedTest();
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  // Load result from localStorage
  const stored = useMemo(() => {
    const results = JSON.parse(localStorage.getItem('velociq_results') || '[]');
    return results.find((r: any) => r.testId === testId || r.id === testId) as (SpeedTestResult & { id: string }) | undefined;
  }, [testId]);

  const isLoading = stage !== 'idle' && stage !== 'done' && stage !== 'error';

  if (!stored) {
    return (
      <PageWrapper>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="glass-card p-8 text-center max-w-md">
            <AlertTriangle className="w-10 h-10 text-warning mx-auto mb-4" />
            <h2 className="font-display font-bold text-xl text-text-primary mb-2">Report Not Found</h2>
            <p className="font-body text-sm text-text-secondary mb-6">This report may have expired or the link is invalid.</p>
            <button onClick={() => navigate('/')}
              className="font-display font-bold text-sm tracking-[0.04em] px-6 py-3 rounded-[10px] bg-accent-green text-primary-foreground hover:scale-[1.03] active:scale-[0.98] transition-all">
              Run a New Test
            </button>
          </div>
        </div>
      </PageWrapper>
    );
  }

  const data = device === 'mobile' ? stored.mobile : stored.desktop;
  const scoreColor = getScoreColorClass(data.score);

  const handleRetest = async () => {
    const result = await runTest(stored.mobile.url);
    if (result) navigate(`/results/${result.testId}`);
  };

  const handleDownload = () => {
    if (!unlocked) {
      setEmailModalOpen(true);
      return;
    }
    const doc = generatePdfReport(stored.mobile, stored.desktop);
    doc.save(`velociq-report-${Date.now()}.pdf`);
  };

  const handleEmailSubmit = (email: string) => {
    // Store lead locally (would go to Supabase with Cloud enabled)
    const leads = JSON.parse(localStorage.getItem('velociq_leads') || '[]');
    leads.push({ email, testId, source: 'unlock', createdAt: new Date().toISOString() });
    localStorage.setItem('velociq_leads', JSON.stringify(leads));
    setUnlocked(true);

    // Auto-download PDF
    setTimeout(() => {
      const doc = generatePdfReport(stored.mobile, stored.desktop);
      doc.save(`velociq-report-${Date.now()}.pdf`);
    }, 500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'VelocIQ Report', url: window.location.href });
    }
  };

  return (
    <>
      {isLoading && <LoadingScreen stage={stage} />}
      <PageWrapper>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Sidebar */}
            <ResultsSidebar
              url={data.url}
              timestamp={data.timestamp}
              onRetest={handleRetest}
              onDownload={handleDownload}
            />

            {/* Main content */}
            <div className="flex-1 min-w-0 space-y-12">
              {/* Device toggle */}
              <DeviceToggle device={device} onToggle={setDevice} />

              {/* Score overview */}
              <section id="score-overview" className="scroll-mt-24 flex flex-col items-center text-center">
                <ScoreGauge score={data.score} size={window.innerWidth < 768 ? 160 : 200} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 space-y-2"
                >
                  <p className={`font-display font-bold text-lg ${scoreColor}`}>{getScoreLabel(data.score)}</p>
                  <p className="font-body text-sm text-text-secondary">{getFasterThanPercent(data.score)}</p>
                  <p className="font-mono text-xs text-accent-green">{data.url}</p>
                  <p className="font-body text-xs text-text-secondary">
                    {new Date(data.timestamp).toLocaleDateString()} at {new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </motion.div>
              </section>

              {/* Core metrics */}
              <MetricsPanel metrics={data.metrics} />

              {/* Recommendations */}
              <RecommendationsPanel
                recommendations={data.recommendations}
                allUnlocked={unlocked}
                onUnlock={() => setEmailModalOpen(true)}
              />

              {/* Phase 3 placeholders */}
              <section id="resources" className="scroll-mt-24">
                <div className="glass-card p-8 text-center opacity-50">
                  <h3 className="font-display font-bold text-lg text-text-primary mb-2">Resource Breakdown</h3>
                  <p className="font-body text-sm text-text-secondary">Full resource analysis available in next update</p>
                  <span className="inline-block mt-3 badge-warning text-xs font-body px-3 py-1 rounded-full">Coming Soon</span>
                </div>
              </section>

              <section id="diagnostics" className="scroll-mt-24">
                <div className="glass-card p-8 text-center opacity-50">
                  <h3 className="font-display font-bold text-lg text-text-primary mb-2">Waterfall Chart</h3>
                  <p className="font-body text-sm text-text-secondary">Detailed request waterfall coming soon</p>
                  <span className="inline-block mt-3 badge-warning text-xs font-body px-3 py-1 rounded-full">Coming Soon</span>
                </div>
              </section>

              {/* Mobile bottom bar */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-3 flex gap-2 border-t border-border"
                style={{ background: 'hsla(216, 31%, 5%, 0.95)', backdropFilter: 'blur(12px)' }}>
                <button onClick={handleShare}
                  className="p-3 rounded-lg border border-accent-green/30 text-accent-green">
                  <Share2 className="w-4 h-4" />
                </button>
                <button onClick={handleRetest}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border border-accent-green/30 text-accent-green text-sm font-body">
                  <RotateCcw className="w-4 h-4" /> Re-Test
                </button>
                <button onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-[10px] bg-accent-green text-primary-foreground text-sm font-display font-bold tracking-[0.04em]">
                  <Download className="w-4 h-4" /> PDF
                </button>
              </div>
            </div>
          </div>
        </div>

        <EmailCaptureModal
          isOpen={emailModalOpen}
          onClose={() => setEmailModalOpen(false)}
          onSubmit={handleEmailSubmit}
        />
      </PageWrapper>
    </>
  );
}
