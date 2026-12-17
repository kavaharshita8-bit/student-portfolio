import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader({ logoText = 'HK', onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let current = 0;
    const timer = window.setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 14) + 9);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 320);
      }
    }, 55);

    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.9 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-studio-bg text-studio-text"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <defs>
                  <linearGradient id="hkPreloaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="50%" stopColor="#db2777" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                <motion.rect
                  x="8"
                  y="8"
                  width="104"
                  height="104"
                  rx="26"
                  fill="none"
                  stroke="url(#hkPreloaderGrad)"
                  strokeWidth="3"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: progress / 100, opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.path
                  d="M34 38 V82 M34 60 H54 M54 38 V82"
                  fill="none"
                  stroke="#121429"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M68 38 V82 M88 38 L68 60 L88 82"
                  fill="none"
                  stroke="url(#hkPreloaderGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: 'easeInOut' }}
                />
              </svg>
              <span className="sr-only">{logoText}</span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-2xl font-medium tracking-widest gradient-text">
                {String(progress).padStart(3, '0')}%
              </span>
              <div className="h-1 w-48 overflow-hidden rounded-full bg-accent-violet/15">
                <motion.div
                  className="h-full rounded-full bg-studio-gradient"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
