import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface Props {
  score: number;
  size?: number;
}

export default function ScoreGauge({ score, size = 200 }: Props) {
  const [count, setCount] = useState(0);
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const animRef = useRef<number>(0);

  const color = score >= 90 ? 'hsl(153, 100%, 50%)' : score >= 50 ? 'hsl(43, 100%, 50%)' : 'hsl(351, 100%, 62%)';
  const glowColor = score >= 90 ? 'hsla(153,100%,50%,0.15)' : score >= 50 ? 'hsla(43,100%,50%,0.15)' : 'hsla(351,100%,62%,0.15)';

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    const animate = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setCount(Math.round(eased * score));
      if (t < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [score]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Glow */}
      <div className="absolute inset-0 rounded-full" style={{ boxShadow: `0 0 60px ${glowColor}` }} />

      <svg width={size} height={size} className="transform -rotate-90">
        {/* Track */}
        <circle cx={size/2} cy={size/2} r={radius}
          fill="none" stroke="hsla(209,33%,18%,0.4)" strokeWidth="8" />
        {/* Progress */}
        <motion.circle
          cx={size/2} cy={size/2} r={radius}
          fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display font-extrabold text-text-primary" style={{ fontSize: size * 0.32 }}>
          {count}
        </span>
        <span className="font-body text-xs text-text-secondary mt-1">Performance Score</span>
      </div>
    </div>
  );
}
