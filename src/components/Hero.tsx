import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import SplitText from '@/components/ui/split-text';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.7], [0.55, 0.95]);

  return (
    <section id="hero" ref={ref} className="relative w-full h-screen overflow-hidden">
      {/* Video bleeds edge-to-edge */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 w-full h-[120%]">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://content-studio.biela.dev/cover/3840x2160/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868933602.png/cinematic-slow-handheld-dolly-forward-through-a-dimly-lit-oaxacan-palenque-at-twilight-3840x2160.webp?search_term=fire,smoke,fireplace,flames,glow&img_prompt=Cinematic+slow+handheld+dolly+forward+through+a+dimly+lit+Oaxacan+palenque+at+twilight.+Wide+volcanic+stone+interior+with+low+ceiling,+copper+alembic+still+glowing+warm+amber+in+the+deep+background,+thick+wood+smoke+drifting+horizontally+through+diagonal+shafts+of+golden+firelight.+Hyper-realistic+warm+earthen+color+grade,+deep+burgundy+shadows,+copper+highlights.&w=1920&h=1080&type=image"
          className="w-full h-full object-cover"
        >
          <source
            src="https://content-studio.biela.dev/videos-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779869001785.mp4?search_term=fire,smoke,fireplace,flames,glow&img_prompt=Cinematic+slow+handheld+dolly+forward+through+a+dimly+lit+Oaxacan+palenque+at+twilight.+Wide+volcanic+stone+interior+with+low+ceiling,+copper+alembic+still+glowing+warm+amber+in+the+deep+background,+thick+wood+smoke+drifting+horizontally+through+diagonal+shafts+of+golden+firelight.+Full+silhouette+of+maestro+mezcalero+in+profile+near+the+still,+traditional+white+linen+shirt,+broad-brimmed+sombrero,+hand-rolled+cigarette+ember.+Roasted+agave+hearts+in+raw+earthen+pit+foreground.+Hyper-realistic+warm+earthen+color+grade,+deep+burgundy+shadows,+copper+highlights,+atmospheric+haze+cursor+can+disturb.+Professional+film+grade,+ARRI+ALEXA+aesthetic,+anamorphic+widescreen,+shallow+depth+of+field.&w=1920&h=1080&type=video"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* Earthen overlay tint */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-obsidian/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/20" />
      </motion.div>

      {/* Vertical text accent — left */}
      <div className="absolute left-6 bottom-12 -rotate-90 origin-bottom-left z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/30 font-extralight">
          Santa Catarina Minas · 1892
        </span>
      </div>

      {/* Content grid */}
      <div className="absolute inset-0 z-10 flex items-end pb-20 md:pb-28">
        <div className="max-w-[2400px] w-full mx-auto">
          <div className="grid grid-cols-12 items-end gap-y-10">
            {/* Headline — bottom-left */}
            <div className="col-span-12 px-4 md:col-start-2 md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 5.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg uppercase tracking-ritual text-copper mb-6 flex items-center gap-3"
              >
                <span className="h-px w-10 bg-copper" />
                Mezcal de Olla de Barro
              </motion.div>
              <SplitText
                text="Smoke, earth, and patience —"
                tag="h1"
                className="font-display font-extralight text-bone text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance"
                textAlign="left"
                splitType="chars"
                delay={40}
                duration={1.0}
                ease="power3.out"
                from={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              />
              <SplitText
                text="distilled in clay."
                tag="h1"
                className="font-display italic font-extralight text-copper text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-balance mt-2"
                textAlign="left"
                splitType="chars"
                delay={40}
                duration={1.0}
                ease="power3.out"
                from={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              />
            </div>

            {/* Descriptor + CTA — bottom-right (diagonal tension) */}
            <div className="col-span-12 px-4 md:col-start-9 md:col-span-3 flex flex-col gap-6 max-w-md">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 6.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-lg font-extralight text-bone/70 leading-relaxed"
              >
                Single-village mezcal from a fifth-generation palenque in the highlands of Oaxaca. Wild agave. Open fire. Clay pots.
              </motion.p>
              <motion.a
                href="#heritage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 7.0 }}
                className="inline-flex items-center gap-3 text-lg uppercase tracking-[0.2em] text-bone font-extralight group w-fit"
              >
                <span className="h-px w-12 bg-copper group-hover:w-20 transition-all duration-500" />
                Discover the story
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 7.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-lg uppercase tracking-[0.3em] text-bone/40 font-extralight">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-copper to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
