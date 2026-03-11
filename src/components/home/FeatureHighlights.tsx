import { motion } from 'framer-motion';
import { Activity, ListChecks, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Activity,
    title: 'Real Google Metrics, Explained Simply',
    body: 'See your LCP, CLS, TTFB, and more — with plain English explanations of what each one means for your users and rankings.',
    bullets: ['LCP', 'CLS', 'TTFB', 'TBT', 'FCP', 'Speed Index'],
  },
  {
    icon: ListChecks,
    title: 'Know Exactly What to Fix First',
    body: 'Each issue is ranked by potential score impact, labeled Quick Win or Needs Developer, with estimated point gain shown.',
    bullets: ['Priority ranking', 'Difficulty labels', 'Score impact estimates'],
  },
  {
    icon: Smartphone,
    title: 'Mobile and Desktop — Separately',
    body: "Google ranks your site based on mobile performance. See both scores and know which device needs the most attention.",
    bullets: ['Mobile-first analysis', 'Side-by-side comparison', 'Device-specific fixes'],
  },
];

export default function FeatureHighlights() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-[40px] text-text-primary text-center mb-16"
        >
          Everything You Need to Know
        </motion.h2>

        <div className="space-y-20">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'md:direction-rtl' : ''}`}
            >
              {/* Decorative mockup */}
              <div className={`${i % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="glass-card p-8 flex items-center justify-center min-h-[200px]">
                  <feat.icon className="w-16 h-16 text-accent-green/30" />
                </div>
              </div>

              {/* Text */}
              <div className={`${i % 2 === 1 ? 'md:order-1' : ''}`}>
                <h3 className="font-display font-bold text-2xl text-text-primary mb-3">{feat.title}</h3>
                <p className="font-body text-sm text-text-secondary mb-4">{feat.body}</p>
                <div className="flex flex-wrap gap-2">
                  {feat.bullets.map(b => (
                    <span key={b} className="badge-good text-[11px] font-body font-medium px-3 py-1 rounded-full">{b}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
