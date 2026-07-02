import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Props {
  image: string;
  name: string;
  variety: string;
  abv: string;
  note: string;
  featured?: boolean;
}

const BottleCard: React.FC<Props> = ({ image, name, variety, abv, note, featured = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 20, stiffness: 100, mass: 0.6 });
  const sy = useSpring(my, { damping: 20, stiffness: 100, mass: 0.6 });
  const rotateY = useTransform(sx, [-50, 50], [-6, 6]);
  const rotateX = useTransform(sy, [-50, 50], [4, -4]);

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * 0.4);
    my.set((e.clientY - cy) * 0.4);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      id={`bottle-${variety.toLowerCase()}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateY, rotateX, x: sx, y: sy, transformStyle: 'preserve-3d' }}
      className={`relative group ${featured ? 'h-[640px]' : 'h-[400px]'}`}
    >
      <div
        className="relative h-full overflow-hidden bg-surface"
        style={{ clipPath: 'polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))' }}
      >
        <img src={image} alt={name} className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        {featured && (
          <div className="absolute top-6 right-6 rotate-[-5deg] bg-copper text-obsidian px-3 py-1 text-lg uppercase tracking-[0.2em] font-extralight">
            Limited
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col gap-2">
          <div className="text-lg uppercase tracking-[0.3em] text-copper/80 font-extralight">{variety}</div>
          <h3 className={`font-display font-extralight text-bone ${featured ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl'}`}>{name}</h3>
          <div className="flex items-baseline gap-4 mt-2">
            <span className="font-display text-2xl text-bone/70 font-extralight">{abv}</span>
            <span className="h-px flex-1 bg-bone/15" />
          </div>
          <p className="text-lg text-bone/60 font-extralight mt-3 leading-relaxed">{note}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default BottleCard;
