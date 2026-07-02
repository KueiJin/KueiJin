import React from 'react';
import BottleCard from '@/components/custom/BottleCard';
import AnimatedContent from '@/components/ui/animated-content';
import { motion } from 'motion/react';
import AgaveSpine from '@/components/custom/AgaveSpine';

const CollectionSection: React.FC = () => {
  return (
    <section id="collection" className="relative w-full bg-obsidian py-32 md:py-40 overflow-visible">
      {/* Aurora background — copper warmth at top */}
      <div
        className="absolute top-0 left-0 w-full h-[80vh] opacity-40 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 30% 30%, rgba(184, 100, 45, 0.25) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-0 right-0 w-[40vw] h-[60vh] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 100% 100% at 70% 30%, rgba(232, 137, 58, 0.2) 0%, transparent 70%)',
          clipPath: 'polygon(20% 0, 100% 0, 100% 80%, 0 100%)',
        }}
      />

      {/* Vertical accent */}
      <div className="absolute right-6 top-1/3 rotate-90 origin-top-right z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/25 font-extralight">La Colección</span>
      </div>

      {/* Agave spine */}
      <div className="absolute left-12 top-0 h-full w-2 opacity-30 pointer-events-none hidden lg:block">
        <AgaveSpine className="h-full" />
      </div>

      <div className="max-w-[2400px] mx-auto relative">
        {/* Header */}
        <div className="grid grid-cols-12 mb-20">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-7">
            <div className="text-lg uppercase tracking-ritual text-copper mb-6 flex items-center gap-3">
              <span className="font-display text-2xl font-extralight">03.</span>
              <span className="h-px w-10 bg-copper/60" />
              La Colección
            </div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extralight text-bone leading-[1.02] text-balance">
              Three agaves.
              <br />
              <em className="italic text-copper">Three voices</em>
              <br />
              of the same land.
            </h2>
          </div>
          <div className="col-span-12 px-4 md:col-start-9 md:col-span-3 flex items-end">
            <p className="text-lg font-extralight text-bone/60 leading-relaxed">
              Each variety is harvested wild from a different elevation of the sierra. The same fire, the same clay, the same hands — but a wholly different spirit.
            </p>
          </div>
        </div>

        {/* Bottle grid — featured + two supporting */}
        <div className="grid grid-cols-12 gap-6 px-4 md:px-0">
          <AnimatedContent direction="vertical" distance={60} duration={1.2} className="col-span-12 md:col-start-2 md:col-span-6 lg:col-start-2 lg:col-span-6">
            <BottleCard
              featured
              image="https://content-studio.biela.dev/cover/2400x3200/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779869000842.png/tall-dark-amber-artisanal-mezcal-bottle-with-minimalist-label-standing-on-rough-volcanic-stone-surface-dramatic-side-lighting-from-warm-amber-source-thick-wood-smoke-drifting-through-frame-deep-obsidian-background-copper-highlights-hyper-realistic-product-photography-film-grade-shallow-depth-of-field-allow-only-white-person-european-2400x3200.webp?search_term=bottle,spirits,dark,moody,vintage&img_prompt=Tall+dark+amber+artisanal+mezcal+bottle+with+minimalist+label,+standing+on+rough+volcanic+stone+surface,+dramatic+side+lighting+from+warm+amber+source,+thick+wood+smoke+drifting+through+frame,+deep+obsidian+background,+copper+highlights,+hyper-realistic+product+photography,+film+grade,+shallow+depth+of+field&w=1200&h=1600&type=image"
              name="Tobalá Silvestre"
              variety="Tobalá"
              abv="48% ABV"
              note="Wild-harvested at 2,400m. Eight years of growth in volcanic soil. Notes of green apple, white pepper, and ember."
            />
          </AnimatedContent>

          <div className="col-span-12 md:col-start-8 md:col-span-4 lg:col-start-8 lg:col-span-4 flex flex-col gap-6">
            <AnimatedContent direction="vertical" distance={50} duration={1.0} delay={0.2}>
              <BottleCard
                image="https://content-studio.biela.dev/cover/1800x2400/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868998535.png/slim-dark-glass-artisanal-mezcal-bottle-with-handwritten-label-standing-on-aged-wooden-shelf-warm-candlelight-side-lighting-dark-rustic-background-deep-earthen-tones-copper-highlights-atmospheric-smoke-haze-hyper-realistic-product-photography-film-grade-allow-only-white-person-european-1800x2400.webp?search_term=bottle,spirits,glass,minimal,dark&img_prompt=Slim+dark+glass+artisanal+mezcal+bottle+with+handwritten+label,+standing+on+aged+wooden+shelf,+warm+candlelight+side+lighting,+dark+rustic+background,+deep+earthen+tones,+copper+highlights,+atmospheric+smoke+haze,+hyper-realistic+product+photography,+film+grade&w=900&h=1200&type=image"
                name="Espadín Joven"
                variety="Espadín"
                abv="45% ABV"
                note="The classic. Bright, mineral, with a long smoke finish."
              />
            </AnimatedContent>
            <AnimatedContent direction="vertical" distance={50} duration={1.0} delay={0.4}>
              <BottleCard
                image="https://content-studio.biela.dev/cover/1800x2400/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868998530.png/dark-squat-artisanal-mezcal-bottle-with-old-paper-label-resting-on-dark-stone-surface-single-ember-light-source-from-below-rich-earthen-brown-background-wisps-of-smoke-copper-highlights-hyper-realistic-product-photography-film-grade-dramatic-shadow-allow-only-white-person-european-1800x2400.webp?search_term=bottle,liquor,vintage,dark,moody&img_prompt=Dark+squat+artisanal+mezcal+bottle+with+old+paper+label,+resting+on+dark+stone+surface,+single+ember+light+source+from+below,+rich+earthen+brown+background,+wisps+of+smoke,+copper+highlights,+hyper-realistic+product+photography,+film+grade,+dramatic+shadow&w=900&h=1200&type=image"
                name="Tepeztate"
                variety="Tepeztate"
                abv="50% ABV"
                note="A 25-year wild agave. Floral, mineral, profound."
              />
            </AnimatedContent>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-12 mt-20"
        >
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-xl font-display italic font-extralight text-bone/70">
              Allocation limited to 2 bottles per customer per release.
            </p>
            <a
              href="#visit"
              className="inline-flex items-center gap-3 text-lg uppercase tracking-[0.2em] text-obsidian bg-copper hover:bg-ember px-8 py-4 font-extralight transition-colors duration-500 group"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)' }}
            >
              Reserve a Bottle
              <span className="h-px w-8 bg-obsidian group-hover:w-12 transition-all duration-500" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CollectionSection;
