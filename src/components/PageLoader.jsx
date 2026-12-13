import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import mainLogo from '../assets/mainlogo_circular.png';

const MIN_DISPLAY_MS = 900;
const MAX_WAIT_MS = 2500;

/**
 * Full-screen splash loader displaying The Wave logo on initial page load or refresh.
 */
const PageLoader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    let hideTimer;

    const finishLoading = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      hideTimer = setTimeout(() => setVisible(false), remaining);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
    }

    // Safety fallback so the loader never blocks the page indefinitely
    const fallbackTimer = setTimeout(() => setVisible(false), MAX_WAIT_MS);

    return () => {
      window.removeEventListener('load', finishLoading);
      clearTimeout(hideTimer);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-pearl select-none"
          aria-label="Loading The Wave"
          role="status"
        >
          {/* Soft ambient glow */}
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-36 h-36 md:w-44 md:h-44 rounded-full bg-ocean/15 blur-xl"
            />

            {/* Spinning subtle accent ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-transparent border-t-ocean/60 border-r-ocean/20"
            />

            {/* Circular Wave Logo */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden bg-white border-2 border-ocean/20 shadow-[0_10px_40px_rgba(26,143,181,0.18)] flex items-center justify-center p-1"
            >
              <img
                src={mainLogo}
                alt="The Wave"
                className="w-full h-full object-contain rounded-full"
              />
            </motion.div>
          </div>

          {/* Subtle progress bar */}
          <div className="mt-7 w-32 h-1 rounded-full bg-ocean/15 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 rounded-full bg-gradient-to-r from-ocean/40 via-ocean to-ocean/40"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
