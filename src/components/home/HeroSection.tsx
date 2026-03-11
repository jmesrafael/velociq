import { motion } from 'framer-motion';
import UrlInputForm from '@/components/speed/UrlInputForm';

interface Props {
  onSubmit: (url: string) => void;
  loading?: boolean;
}

export default function HeroSection({ onSubmit, loading }: Props) {
  return (
    <section className="min-h-[100vh] flex items-center relative hero-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left — content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-body text-[13px] text-accent-green tracking-[0.12em] uppercase mb-4">
              Website Performance Analysis
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[64px] text-text-primary leading-[1.1] mb-6">
              How Fast Is Your Website?
            </h1>
            <p className="font-body text-lg text-text-secondary max-w-[480px] mb-8">
              Get a complete speed audit in 30 seconds. Discover exactly what's slowing you down and how to fix it.
            </p>
            <UrlInputForm onSubmit={onSubmit} loading={loading} />
          </motion.div>

          {/* Right — empty space per design brief: confidence through void */}
          <div className="lg:col-span-2 hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
