import { motion } from 'framer-motion';
import { Zap, BarChart2, CheckCircle } from 'lucide-react';

const steps = [
  { icon: Zap, title: 'Enter Your URL', desc: 'Paste your site address — any page, any domain.' },
  { icon: BarChart2, title: 'We Analyze Everything', desc: 'PageSpeed Insights scans 20+ performance factors.' },
  { icon: CheckCircle, title: 'Get Your Action Plan', desc: 'Prioritized fixes ranked by score impact.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-[40px] text-text-primary text-center mb-16"
        >
          Three Steps to a Faster Website
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2 }}
              className="glass-card p-6 relative"
            >
              <span className="absolute top-4 left-4 font-mono text-xs text-text-secondary/40">0{i + 1}</span>
              <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center mb-4 mt-4">
                <step.icon className="w-5 h-5 text-accent-green" />
              </div>
              <h3 className="font-display font-bold text-lg text-text-primary mb-2">{step.title}</h3>
              <p className="font-body text-sm text-text-secondary">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
