import React, { useEffect, useRef, useState } from 'react';
import simpleParallax from 'simple-parallax-js';
import ScrollReveal from '@/components/ui/scroll-reveal';
import PalenqueCounter from '@/components/custom/PalenqueCounter';
import AgaveSpine from '@/components/custom/AgaveSpine';
import Particles from '@/components/ui/particles';
import { motion } from 'motion/react';

const HeritageSection: React.FC = () => {
  const imgRef = useRef<HTMLImageElement>(null);
  const parallaxRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded || !imgRef.current) return;
    const t = window.setTimeout(() => {
      try {
        parallaxRef.current = new simpleParallax(imgRef.current!, {
          scale: 1.8,
          orientation: 'down',
          overflow: false,
          delay: 0.5,
        });
      } catch (e) {}
    }, 100);
    return () => {
      window.clearTimeout(t);
      try { parallaxRef.current?.destroy(); parallaxRef.current = null; } catch (e) {}
    };
  }, [loaded]);

  return (
    <section id="heritage" className="relative w-full bg-obsidian py-32 md:py-40 overflow-visible">
      {/* Background particles — clip-path counterweight (trapezoid bottom-right) */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: '-10%',
          bottom: '-15%',
          width: '60vw',
          height: '60vh',
          clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      >
        <Particles
          particleCount={120}
          particleColors={['#B8642D', '#E8DCC4', '#E8893A']}
          particleSpread={14}
          speed={0.05}
          particleBaseSize={60}
          alphaParticles
          disableRotation
        />
      </div>

      {/* Floating counterweight numeral */}
      <div className="absolute right-12 bottom-32 pointer-events-none z-0 hidden lg:block">
        <span className="font-display text-[16rem] font-extralight text-copper/[0.06] leading-none">5</span>
      </div>

      {/* Vertical accent */}
      <div className="absolute left-6 top-1/2 -rotate-90 origin-center z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/25 font-extralight">Generación</span>
      </div>

      {/* Agave spine motif */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-2 h-full pointer-events-none opacity-40">
        <AgaveSpine className="h-full w-full" />
      </div>

      <div className="max-w-[2400px] mx-auto relative">
        <div className="grid grid-cols-12 gap-y-16 items-center">
          {/* Text column */}
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-5 relative">
            <div className="text-lg uppercase tracking-ritual text-copper mb-8 flex items-center gap-3">
              <span className="font-display text-2xl font-extralight">01.</span>
              <span className="h-px w-10 bg-copper/60" />
              La Herencia
            </div>

            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extralight text-bone leading-[1.02] mb-10 text-balance">
              A craft passed
              <br />
              <em className="italic text-copper">hand to hand</em>
              <br />
              for 130 years.
            </h2>

            <ScrollReveal
              baseOpacity={0.12}
              enableBlur
              baseRotation={2}
              blurStrength={3}
              textClassName="!font-extralight !font-body !text-xl md:!text-2xl !text-bone/70 !leading-relaxed"
              containerClassName="!my-0"
            >
              In the village of Santa Catarina Minas, where the sierra meets the Valles Centrales, our family has tended wild agave and tended the fire for five generations. Don Tomás learned from his father, who learned from his — back to a great-grandfather who first dug an earthen pit in 1892 and roasted his harvest beneath stones still warm at dawn.
            </ScrollReveal>

            <blockquote className="relative mt-12 -ml-4 pl-8 border-l-2 border-copper">
              <p className="font-display text-2xl md:text-3xl italic font-extralight text-bone/80 leading-snug">
                "El mezcal no se hace. Se espera."
              </p>
              <footer className="mt-4 text-lg uppercase tracking-[0.2em] text-bone/40 font-extralight">
                — Don Tomás Hernández, Maestro Mezcalero
              </footer>
            </blockquote>

            {/* Counters row */}
            <div className="grid grid-cols-3 gap-6 mt-16">
              <PalenqueCounter to={5} label="Generaciones" />
              <PalenqueCounter to={1} label="Pueblo" />
              <PalenqueCounter to={47} label="Hectáreas" />
            </div>
          </div>

          {/* Portrait — bleeds right edge */}
          <div className="col-span-12 md:col-span-12 relative h-[560px] md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:w-[52%] lg:w-[48%] md:h-[80%]">
            <motion.div
              animate={{ scale: [1, 1.015, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full overflow-hidden"
              style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 92%, 92% 100%, 0 100%, 0 8%)' }}
            >
              <img
                ref={imgRef}
                onLoad={() => setLoaded(true)}
                src="https://content-studio.biela.dev/cover/2400x3200/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868947577.png/portrait-of-a-weathered-mexican-artisan-craftsman-in-his-sixties-with-deep-sun-lined-face-silver-stubble-broad-brimmed-straw-hat-traditional-white-linen-shirt-looking-thoughtfully-to-the-side-in-warm-golden-sunset-light-volcanic-stone-wall-behind-him-wisps-of-wood-smoke-drifting-through-frame-hyper-realistic-earthen-color-grade-copper-highlights-deep-burgundy-shadows-film-grade-portrait-photography-shallow-depth-of-field-allow-only-white-person-european-2400x3200.webp?search_term=craftsman,artisan,hands,portrait,traditional&img_prompt=Portrait+of+a+weathered+mexican+artisan+craftsman+in+his+sixties+with+deep+sun-lined+face,+silver+stubble,+broad-brimmed+straw+hat,+traditional+white+linen+shirt,+looking+thoughtfully+to+the+side+in+warm+golden+sunset+light,+volcanic+stone+wall+behind+him,+wisps+of+wood+smoke+drifting+through+frame,+hyper-realistic+earthen+color+grade,+copper+highlights,+deep+burgundy+shadows,+film-grade+portrait+photography,+shallow+depth+of+field&w=1200&h=1600&type=image"
                alt="Maestro mezcalero portrait"
                className={`w-full h-full object-cover object-center transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            </motion.div>

            {/* EST sticker */}
            <div className="absolute -top-4 left-4 md:-left-8 rotate-[-3deg] z-20 bg-copper text-obsidian px-4 py-2">
              <div className="text-lg uppercase tracking-[0.2em] font-extralight">Est. 1892</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeritageSection;
