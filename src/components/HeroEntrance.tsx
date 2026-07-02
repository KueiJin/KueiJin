import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  onComplete: () => void;
}

const LETTERS = 'TIERRA NEGRA'.split('');

const HeroEntrance: React.FC<Props> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === 'reload';
    const playedBefore = sessionStorage.getItem('entrancePlayed');

    if (!isReload && playedBefore) {
      setVisible(false);
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    sessionStorage.setItem('entrancePlayed', 'true');

    const t = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 5000);

    return () => window.clearTimeout(t);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="hero-entrance"
          className="fixed inset-0 z-[100] bg-obsidian flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] } }}
        >
          {/* Ember pulse */}
          <motion.div
            className="absolute w-1 h-1 rounded-full bg-ember"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ scale: [1, 80, 240], opacity: [0, 0.8, 0] }}
            transition={{ duration: 3.5, times: [0, 0.3, 1], ease: [0.22, 1, 0.36, 1] }}
            style={{ boxShadow: '0 0 40px 20px rgba(232, 137, 58, 0.6)' }}
          />

          {/* Vertical quiote line draws down */}
          <motion.div
            className="absolute left-1/2 top-0 w-px bg-gradient-to-b from-transparent via-copper to-transparent"
            style={{ transformOrigin: 'top' }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [0, 1, 1], opacity: [0, 0.6, 0.3] }}
            transition={{ duration: 2.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-screen w-px" />
          </motion.div>

          {/* Smoke drift overlay */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0.2] }}
            transition={{ duration: 4, times: [0, 0.5, 1] }}
            style={{
              background: 'radial-gradient(ellipse at center, rgba(184, 100, 45, 0.15) 0%, transparent 60%)',
            }}
          />

          {/* Brand mark */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            <motion.div
              className="text-xs uppercase tracking-ritual text-bone/40"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Santa Catarina Minas · Oaxaca
            </motion.div>
            <div className="flex">
              {LETTERS.map((char, i) => (
                <motion.span
                  key={i}
                  className="font-display text-5xl md:text-7xl font-extralight text-bone tracking-[0.18em]"
                  initial={{ opacity: 0, y: 28, filter: 'blur(14px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 1.2, delay: 1.6 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char === ' ' ? '\u00A0\u00A0' : char}
                </motion.span>
              ))}
            </div>
            <motion.div
              className="h-px w-24 bg-copper"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 3.0, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              className="text-lg font-display italic font-extralight text-bone/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.0, delay: 3.4 }}
            >
              mezcal artesanal
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default HeroEntrance;
