import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export interface HorizontalScrollerProps {
  children: React.ReactNode;
  top?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const HorizontalScroller: React.FC<HorizontalScrollerProps> = ({ children, top = 0, className, style }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sizerRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);

  useLayoutEffect(() => {
    if (!scrollRef.current || !sizerRef.current) return;
    setScrollRange(scrollRef.current.scrollWidth);

    const onResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        setContentWidth(entry.contentRect.width);
        if (scrollRef.current) setScrollRange(scrollRef.current.scrollWidth);
      }
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(sizerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const transform = useTransform(scrollYProgress, [0, 1], [0, -scrollRange + contentWidth]);
  const spring = useSpring(transform, { damping: 60, mass: 1, stiffness: 400 });

  return (
    <div ref={containerRef} className={className} style={style}>
      <div style={{ position: 'sticky', top }}>
        <div style={{ overflow: 'hidden' }}>
          <motion.div ref={scrollRef} style={{ x: spring }}>
            {children}
          </motion.div>
        </div>
      </div>
      <div ref={sizerRef} aria-hidden style={{ width: '100%', height: scrollRange }} />
    </div>
  );
};

export default HorizontalScroller;
