import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const CursorSmoke: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const trailX = useSpring(cursorX, { damping: 30, stiffness: 200, mass: 0.5 });
  const trailY = useSpring(cursorY, { damping: 30, stiffness: 200, mass: 0.5 });
  const smokeX = useSpring(cursorX, { damping: 50, stiffness: 80, mass: 1.2 });
  const smokeY = useSpring(cursorY, { damping: 50, stiffness: 80, mass: 1.2 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div id="cursor-smoke" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      {/* Smoke dissipation (slowest, largest) */}
      <motion.div
        className="absolute w-24 h-24 rounded-full"
        style={{
          x: smokeX,
          y: smokeY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(184,100,45,0.18) 0%, transparent 70%)',
          filter: 'blur(12px)',
        }}
      />
      {/* Trail (medium) */}
      <motion.div
        className="absolute w-6 h-6 rounded-full"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(232,220,196,0.3) 0%, transparent 70%)',
          filter: 'blur(2px)',
        }}
      />
      {/* Core dot (instant, no spring) */}
      <motion.div
        className="absolute w-1.5 h-1.5 rounded-full bg-ember"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 12px 2px rgba(232,137,58,0.7)',
        }}
      />
    </div>
  );
};

export default CursorSmoke;
