import { motion } from 'framer-motion';
import UrlInputForm from '@/components/speed/UrlInputForm';

interface Props {
  onSubmit: (url: string) => void;
  loading?: boolean;
}

export default function FinalCTASection({ onSubmit, loading }: Props) {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 hero-glow" />
      <div className="max-w-xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-3xl sm:text-[40px] text-text-primary mb-4"
        >
          Test Your Site Right Now
        </motion.h2>
        <p className="font-body text-sm text-text-secondary mb-8">
          No account needed. No credit card. Just results.
        </p>
        <UrlInputForm onSubmit={onSubmit} loading={loading} />
      </div>
    </section>
  );
}
