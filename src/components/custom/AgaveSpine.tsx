import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

interface Props {
  className?: string;
  color?: string;
}

const AgaveSpine: React.FC<Props> = ({ className = '', color = '#B8642D' }) => {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    const length = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDasharray = String(length);
    pathRef.current.style.strokeDashoffset = String(length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && pathRef.current) {
            anime({
              targets: pathRef.current,
              strokeDashoffset: [length, 0],
              easing: 'easeOutCubic',
              duration: 2200,
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(pathRef.current);

    return () => {
      observer.disconnect();
      anime.remove(pathRef.current as any);
    };
  }, []);

  return (
    <svg
      className={className}
      viewBox="0 0 20 600"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M10 0 L10 200 M10 200 L4 220 M10 200 L16 220 M10 230 L3 255 M10 230 L17 255 M10 260 L2 290 M10 260 L18 290 M10 295 L10 600"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
};

export default AgaveSpine;
