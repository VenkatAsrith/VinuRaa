import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_INFO } from '../data/navigation';

export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('vinura_loaded');
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      sessionStorage.setItem('vinura_loaded', '1');
      setVisible(false);
      return;
    }

    const start = performance.now();
    const minDuration = 640;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minDuration);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1 || document.readyState !== 'complete') {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('vinura_loaded', '1');
        setTimeout(() => setVisible(false), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    const safetyTimer = window.setTimeout(() => {
      sessionStorage.setItem('vinura_loaded', '1');
      setVisible(false);
    }, 1400);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vinura-page-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#F4F1EC] sm:px-12"
          aria-live="polite"
          aria-label="Loading VINURA"
        >
          <div className="flex items-center justify-between font-mono-label text-[11px] text-[#B8B5B0]">
            <span>VINURA / TECHNOLOGY LEARNING</span>
            <span>{progress}%</span>
          </div>

          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden bg-[#111111]"
            >
              <img
                src={SITE_INFO.assets.logo}
                alt="VINURA logo"
                className="h-24 w-auto object-contain sm:h-32"
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.4 }}
              className="mt-4 font-mono-label text-xs text-[#B8B5B0]"
            >
              {SITE_INFO.tagline}
            </motion.p>
          </div>

          <div className="w-full">
            <div className="h-[2px] w-full overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-[#B52F32]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
