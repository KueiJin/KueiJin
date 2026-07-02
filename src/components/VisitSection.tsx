import React, { useEffect, useRef, useState } from 'react';
import simpleParallax from 'simple-parallax-js';
import { motion, useMotionValue, useSpring } from 'motion/react';
import Particles from '@/components/ui/particles';
import TrueFocus from '@/components/ui/true-focus';
import AgaveSpine from '@/components/custom/AgaveSpine';

const VisitSection: React.FC = () => {
  const imgRef = useRef<HTMLImageElement>(null);
  const parallaxRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cmx = useMotionValue(0);
  const cmy = useMotionValue(0);
  const sx = useSpring(cmx, { damping: 18, stiffness: 200 });
  const sy = useSpring(cmy, { damping: 18, stiffness: 200 });

  useEffect(() => {
    if (!loaded || !imgRef.current) return;
    const t = window.setTimeout(() => {
      try {
        parallaxRef.current = new simpleParallax(imgRef.current!, {
          scale: 2.0,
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

  const handleCtaMove = (e: React.MouseEvent) => {
    if (!ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    cmx.set((e.clientX - cx) * 0.35);
    cmy.set((e.clientY - cy) * 0.35);
  };

  const handleCtaLeave = () => {
    cmx.set(0);
    cmy.set(0);
  };

  return (
    <section id="visit" className="relative w-full overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Full bleed background image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          onLoad={() => setLoaded(true)}
          src="https://content-studio.biela.dev/cover/4800x3200/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779869049467.png/sweeping-cinematic-wide-shot-of-an-oaxacan-agave-field-at-golden-hour-sunset-rows-of-wild-blue-agave-plants-stretching-to-distant-sierra-mountains-warm-amber-light-raking-across-the-landscape-dramatic-long-shadows-deep-earthen-browns-and-coppers-atmospheric-haze-hyper-realistic-landscape-photography-film-grade-anamorphic-widescreen-allow-only-white-person-european-4800x3200.webp?search_term=agave,desert,mexico,landscape,sunset&img_prompt=Sweeping+cinematic+wide+shot+of+an+oaxacan+agave+field+at+golden+hour+sunset,+rows+of+wild+blue+agave+plants+stretching+to+distant+sierra+mountains,+warm+amber+light+raking+across+the+landscape,+dramatic+long+shadows,+deep+earthen+browns+and+coppers,+atmospheric+haze,+hyper-realistic+landscape+photography,+film+grade,+anamorphic+widescreen&w=2400&h=1600&type=image"
          alt="Agave field in Oaxaca at sunset"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 bg-obsidian/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/40" />
      </div>

      {/* Particles smoke overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Particles
          particleCount={80}
          particleColors={['#B8642D', '#E8DCC4']}
          particleSpread={16}
          speed={0.04}
          particleBaseSize={50}
          alphaParticles
          disableRotation
        />
      </div>

      {/* Vertical accent */}
      <div className="absolute left-6 bottom-32 -rotate-90 origin-bottom-left z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/40 font-extralight">Reservar</span>
      </div>

      {/* Agave spine — full height ritual closure */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-2 opacity-50 pointer-events-none hidden md:block">
        <AgaveSpine className="h-full w-full" color="#E8893A" />
      </div>

      <div className="relative max-w-[2400px] mx-auto py-32 md:py-40 z-10 min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-12 gap-y-12 items-start">
          {/* Headline — top-left (diagonal tension start) */}
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-6">
            <div className="text-lg uppercase tracking-ritual text-copper mb-6 flex items-center gap-3">
              <span className="font-display text-2xl font-extralight">05.</span>
              <span className="h-px w-10 bg-copper/60" />
              Visite el Palenque
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extralight text-bone leading-[0.98] text-balance mb-10">
              Come watch
              <br />
              <em className="italic text-copper">the smoke rise</em>
              <br />
              for yourself.
            </h2>
            <p className="text-xl md:text-2xl font-extralight text-bone/75 leading-relaxed max-w-xl">
              We host three visitors per month at our family palenque in Santa Catarina Minas. A day with Don Tomás. A walk through the agave fields. A tasting beside the still.
            </p>

            {/* TrueFocus on locations */}
            <div className="mt-12">
              <div className="text-lg uppercase tracking-[0.2em] text-bone/40 font-extralight mb-4">Encuéntrenos en</div>
              <div className="font-display text-2xl md:text-3xl text-bone font-extralight">
                <TrueFocus
                  sentence="Oaxaca · Minas · Tlacolula"
                  borderColor="#B8642D"
                  glowColor="rgba(184, 100, 45, 0.5)"
                  blurAmount={3}
                  animationDuration={0.8}
                  pauseBetweenAnimations={1.4}
                />
              </div>
            </div>
          </div>

          {/* CTA — bottom-right (diagonal tension end) */}
          <div className="col-span-12 px-4 md:col-start-9 md:col-span-3 flex flex-col gap-8 mt-12 md:mt-32">
            {/* Status callout */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-3 border border-copper/40 p-5 bg-obsidian/40 backdrop-blur-sm"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)' }}
            >
              <div className="w-2 h-2 rounded-full bg-ember mt-2 shrink-0" style={{ boxShadow: '0 0 8px rgba(232,137,58,0.7)' }} />
              <div>
                <div className="text-lg uppercase tracking-[0.2em] text-copper font-extralight">Disponible</div>
                <div className="text-lg font-extralight text-bone/80 mt-1">Solo 3 visitantes / mes</div>
                <div className="text-lg font-extralight text-bone/50 mt-1">Próxima: Noviembre 2024</div>
              </div>
            </motion.div>

            {/* MAGNETIC + GLOW CTA */}
            <motion.div style={{ x: sx, y: sy }} className="relative w-fit">
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 -m-1 bg-copper blur-xl"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)' }}
              />
              <a
                ref={ctaRef}
                href="mailto:reservar@tierranegra.mx"
                onMouseMove={handleCtaMove}
                onMouseLeave={handleCtaLeave}
                className="relative inline-flex items-center gap-3 text-xl uppercase tracking-[0.2em] text-obsidian bg-copper hover:bg-ember px-10 py-5 font-extralight transition-colors duration-500 group"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)' }}
              >
                Reservar Visita
                <span className="h-px w-10 bg-obsidian group-hover:w-16 transition-all duration-500" />
              </a>
            </motion.div>

            {/* Trust marker */}
            <div className="flex items-center gap-3 mt-2">
              <div className="w-10 h-10 border border-bone/30 flex items-center justify-center text-lg font-display text-bone/60">N</div>
              <div>
                <div className="text-lg font-extralight text-bone/70">NOM 070</div>
                <div className="text-lg uppercase tracking-[0.15em] text-bone/40 font-extralight">Certificado</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitSection;
