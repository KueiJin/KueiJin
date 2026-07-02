import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string | ((t: number) => number);
  splitType?: 'chars' | 'words' | 'lines' | 'words, chars';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  textAlign?: React.CSSProperties['textAlign'];
  onLetterAnimationComplete?: () => void;
}

const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delay = 60,
  duration = 1.0,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-50px',
  tag = 'p',
  textAlign = 'left',
  onLetterAnimationComplete,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [fontsLoaded, setFontsLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (document.fonts.status === 'loaded') setFontsLoaded(true);
    else document.fonts.ready.then(() => setFontsLoaded(true));
  }, []);

  useGSAP(
    () => {
      if (!ref.current || !text || !fontsLoaded) return;
      const el = ref.current as HTMLElement & { _rbsplitInstance?: GSAPSplitText };

      if (el._rbsplitInstance) {
        try { el._rbsplitInstance.revert(); } catch (_) {}
        el._rbsplitInstance = undefined;
      }

      const startPct = (1 - threshold) * 100;
      const start = `top ${startPct}%`;

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        linesClass: 'split-line',
        wordsClass: 'split-word',
        charsClass: 'split-char',
        onSplit: (self: GSAPSplitText) => {
          let targets: Element[] = [];
          if (splitType.includes('chars') && self.chars?.length) targets = self.chars;
          if (!targets.length && splitType.includes('words') && self.words.length) targets = self.words;
          if (!targets.length && splitType.includes('lines') && self.lines.length) targets = self.lines;
          if (!targets.length) targets = (self.chars || self.words || self.lines) as Element[];

          return gsap.fromTo(targets, { ...from }, {
            ...to,
            duration,
            ease,
            stagger: delay / 1000,
            scrollTrigger: { trigger: el, start, once: true },
            onComplete: () => onLetterAnimationComplete?.(),
            willChange: 'transform, opacity, filter',
            force3D: true,
          });
        },
      });
      el._rbsplitInstance = splitInstance;

      return () => {
        ScrollTrigger.getAll().forEach((st) => { if (st.trigger === el) st.kill(); });
        try { splitInstance.revert(); } catch (_) {}
        el._rbsplitInstance = undefined;
      };
    },
    { dependencies: [text, fontsLoaded, delay, duration, ease, splitType], scope: ref }
  );

  const style: React.CSSProperties = { textAlign, willChange: 'transform, opacity' };
  const classes = `split-parent overflow-hidden inline-block whitespace-normal ${className}`;
  const Tag = tag as keyof JSX.IntrinsicElements;
  return React.createElement(Tag, { ref: ref as any, style, className: classes }, text);
};

export default SplitText;
