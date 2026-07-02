import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type LogoItem =
  | { node: React.ReactNode; href?: string; title?: string; ariaLabel?: string }
  | { src: string; alt?: string; href?: string; title?: string; width?: number; height?: number };

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

const SMOOTH_TAU = 0.25;
const MIN_COPIES = 2;
const COPY_HEADROOM = 2;

const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

const LogoLoop: React.FC<LogoLoopProps> = ({
  logos,
  speed = 60,
  direction = 'left',
  width = '100%',
  logoHeight = 36,
  gap = 60,
  pauseOnHover = true,
  fadeOut = true,
  fadeOutColor,
  ariaLabel = 'Press logos',
  className,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<HTMLUListElement>(null);

  const [seqWidth, setSeqWidth] = useState(0);
  const [copyCount, setCopyCount] = useState(MIN_COPIES);
  const [isHovered, setIsHovered] = useState(false);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const targetVelocity = useMemo(() => {
    const mag = Math.abs(speed);
    return direction === 'left' ? mag : -mag;
  }, [speed, direction]);

  const updateDimensions = useCallback(() => {
    const containerWidth = containerRef.current?.clientWidth ?? 0;
    const seqW = seqRef.current?.getBoundingClientRect?.().width ?? 0;
    if (seqW > 0) {
      setSeqWidth(Math.ceil(seqW));
      const copies = Math.ceil(containerWidth / seqW) + COPY_HEADROOM;
      setCopyCount(Math.max(MIN_COPIES, copies));
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver(updateDimensions);
    ro.observe(containerRef.current);
    if (seqRef.current) ro.observe(seqRef.current);
    updateDimensions();
    return () => ro.disconnect();
  }, [updateDimensions, logos, gap, logoHeight]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || seqWidth <= 0) return;

    const animate = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.max(0, ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      const target = isHovered && pauseOnHover ? 0 : targetVelocity;
      const ease = 1 - Math.exp(-dt / SMOOTH_TAU);
      velocityRef.current += (target - velocityRef.current) * ease;
      let next = offsetRef.current + velocityRef.current * dt;
      next = ((next % seqWidth) + seqWidth) % seqWidth;
      offsetRef.current = next;
      track.style.transform = `translate3d(${-next}px, 0, 0)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [targetVelocity, seqWidth, isHovered, pauseOnHover]);

  const cssVars = useMemo(
    () =>
      ({
        '--logoloop-gap': `${gap}px`,
        '--logoloop-logoHeight': `${logoHeight}px`,
        ...(fadeOutColor && { '--logoloop-fadeColor': fadeOutColor }),
      } as React.CSSProperties),
    [gap, logoHeight, fadeOutColor]
  );

  const renderItem = useCallback(
    (item: LogoItem, key: React.Key) => {
      const isNode = 'node' in item;
      const content = isNode ? (
        <span className="inline-flex items-center text-bone/55 hover:text-copper transition-colors duration-500">{item.node}</span>
      ) : (
        <img src={item.src} alt={item.alt ?? ''} className="h-[var(--logoloop-logoHeight)] w-auto block object-contain opacity-55 hover:opacity-100 transition-opacity duration-500" />
      );
      return (
        <li key={key} className="flex-none mr-[var(--logoloop-gap)]" role="listitem">
          {item.href ? (
            <a href={item.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center">
              {content}
            </a>
          ) : (
            content
          )}
        </li>
      );
    },
    []
  );

  const lists = useMemo(
    () =>
      Array.from({ length: copyCount }, (_, i) => (
        <ul key={`copy-${i}`} className="flex items-center" role="list" ref={i === 0 ? seqRef : undefined}>
          {logos.map((item, idx) => renderItem(item, `${i}-${idx}`))}
        </ul>
      )),
    [copyCount, logos, renderItem]
  );

  return (
    <div
      ref={containerRef}
      className={cx('relative overflow-x-hidden', className)}
      style={{ width: typeof width === 'number' ? `${width}px` : width, ...cssVars, ...style }}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {fadeOut && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[clamp(40px,10%,160px)]"
            style={{ background: `linear-gradient(to right, var(--logoloop-fadeColor, #1A1410) 0%, transparent 100%)` }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[clamp(40px,10%,160px)]"
            style={{ background: `linear-gradient(to left, var(--logoloop-fadeColor, #1A1410) 0%, transparent 100%)` }}
          />
        </>
      )}
      <div ref={trackRef} className="flex flex-row w-max will-change-transform select-none">
        {lists}
      </div>
    </div>
  );
};

export default LogoLoop;
