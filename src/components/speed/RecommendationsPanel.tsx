import { ParsedRecommendation } from '@/lib/formatMetrics';
import RecommendationCard from './RecommendationCard';
import { Lock } from 'lucide-react';

interface Props {
  recommendations: ParsedRecommendation[];
  allUnlocked?: boolean;
  onUnlock?: () => void;
}

export default function RecommendationsPanel({ recommendations, allUnlocked, onUnlock }: Props) {
  const visible = allUnlocked ? recommendations : recommendations.slice(0, 5);
  const hiddenCount = allUnlocked ? 0 : Math.max(0, recommendations.length - 5);

  return (
    <section id="recommendations" className="scroll-mt-24">
      <h2 className="font-display font-bold text-2xl text-text-primary mb-1">Your Action Plan</h2>
      <p className="font-body text-sm text-text-secondary mb-6">Ranked by potential score improvement — fix the top issues first</p>

      <div className="space-y-3">
        {visible.map((rec, i) => (
          <RecommendationCard key={rec.id} recommendation={rec} index={i} />
        ))}

        {hiddenCount > 0 && (
          <div className="glass-card p-6 text-center relative overflow-hidden">
            <div className="blur-[2px] absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
            <div className="relative z-10">
              <Lock className="w-5 h-5 text-accent-green mx-auto mb-2" />
              <p className="font-body text-sm text-text-primary mb-3">
                +{hiddenCount} more issues found — Enter your email to unlock the full report
              </p>
              <button onClick={onUnlock}
                className="font-display font-bold text-sm tracking-[0.04em] px-6 py-3 rounded-[10px] bg-accent-green text-primary-foreground hover:scale-[1.03] active:scale-[0.98] transition-all">
                Unlock Full Report
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
