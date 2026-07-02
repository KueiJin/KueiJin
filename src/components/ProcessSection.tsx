import React from 'react';
import HorizontalScroller from '@/components/ui/horizontal-scroller';
import { motion } from 'motion/react';
import SmokeBackground from '@/components/custom/SmokeBackground';

const STAGES = [
  {
    n: '01',
    title: 'El Horno',
    label: 'Roasting Pit',
    days: '8',
    unit: 'Days',
    description: 'Wild agave hearts buried beneath volcanic stones over mesquite embers. The slow smoke is the foundation of every drop.',
    image: 'https://content-studio.biela.dev/cover/2800x3600/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868979711.png/cinematic-wide-shot-of-a-traditional-oaxacan-earthen-roasting-pit-at-dusk-halved-agave-hearts-pias-stacked-in-pyramid-formation-over-glowing-orange-embers-and-volcanic-stones-thick-wood-smoke-rising-vertically-silhouetted-workers-adding-wood-deep-earthen-browns-amber-firelight-copper-highlights-hyper-realistic-film-grade-atmospheric-haze-allow-only-white-person-european-2800x3600.webp?search_term=fire,bonfire,embers,coals,smoke&img_prompt=Cinematic+wide+shot+of+a+traditional+oaxacan+earthen+roasting+pit+at+dusk,+halved+agave+hearts+piñas+stacked+in+pyramid+formation+over+glowing+orange+embers+and+volcanic+stones,+thick+wood+smoke+rising+vertically,+silhouetted+workers+adding+wood,+deep+earthen+browns,+amber+firelight,+copper+highlights,+hyper-realistic+film+grade,+atmospheric+haze&w=1400&h=1800&type=image',
  },
  {
    n: '02',
    title: 'La Tahona',
    label: 'Stone Mill',
    days: '6',
    unit: 'Hours',
    description: 'A two-ton volcanic wheel pulled in slow circles by a single horse, crushing the smoke-sweet fibers by the patience of an animal.',
    image: 'https://content-studio.biela.dev/cover/2800x3600/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868979355.png/traditional-oaxacan-tahona-stone-grinding-mill-massive-circular-volcanic-stone-wheel-resting-in-a-round-pit-filled-with-crushed-agave-fibers-rough-textured-stone-surface-golden-afternoon-light-filtering-through-wooden-beams-deep-earthen-color-palette-copper-highlights-atmospheric-dust-motes-hyper-realistic-film-grade-shallow-depth-of-field-allow-only-white-person-european-2800x3600.webp?search_term=stone,wheel,grinding,traditional,rustic&img_prompt=Traditional+oaxacan+tahona+stone+grinding+mill,+massive+circular+volcanic+stone+wheel+resting+in+a+round+pit+filled+with+crushed+agave+fibers,+rough+textured+stone+surface,+golden+afternoon+light+filtering+through+wooden+beams,+deep+earthen+color+palette,+copper+highlights,+atmospheric+dust+motes,+hyper-realistic+film+grade,+shallow+depth+of+field&w=1400&h=1800&type=image',
  },
  {
    n: '03',
    title: 'La Olla',
    label: 'Clay Pot Still',
    days: '47',
    unit: '°C',
    description: 'Twin distillations in hand-thrown clay pots — never copper, never steel. The earth itself becomes part of the spirit.',
    image: 'https://content-studio.biela.dev/cover/2800x3600/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868979263.png/traditional-oaxacan-clay-pot-distillation-still-large-dark-ceramic-olla-vessels-set-over-small-wood-fires-steam-rising-through-bamboo-condensers-rustic-wood-and-stone-palenque-interior-warm-amber-firelight-deep-earthen-color-palette-copper-highlights-hyper-realistic-film-grade-atmospheric-haze-allow-only-white-person-european-2800x3600.webp?search_term=ceramic,clay,pottery,traditional,rustic&img_prompt=Traditional+oaxacan+clay+pot+distillation+still,+large+dark+ceramic+olla+vessels+set+over+small+wood+fires,+steam+rising+through+bamboo+condensers,+rustic+wood+and+stone+palenque+interior,+warm+amber+firelight,+deep+earthen+color+palette,+copper+highlights,+hyper-realistic+film+grade,+atmospheric+haze&w=1400&h=1800&type=image',
  },
  {
    n: '04',
    title: 'El Reposo',
    label: 'The Resting',
    days: '6',
    unit: 'Months',
    description: 'The spirit rests in glass — never wood — in the cool darkness of the old stone cellar. Time alone refines what fire has begun.',
    image: 'https://content-studio.biela.dev/cover/2800x3600/i/images-library/69c2451f885b11c3a26887ba/1779867660712-69c2451f885b11c3a26887ba/originals/1779868979256.png/dim-stone-cellar-with-rows-of-vintage-glass-bottles-filled-with-clear-spirit-candlelit-atmosphere-rough-stone-walls-wooden-shelves-amber-golden-lighting-casting-long-shadows-deep-earthen-color-palette-copper-highlights-hyper-realistic-film-grade-atmospheric-haze-shallow-depth-of-field-allow-only-white-person-european-2800x3600.webp?search_term=bottles,glass,cellar,storage,vintage&img_prompt=Dim+stone+cellar+with+rows+of+vintage+glass+bottles+filled+with+clear+spirit,+candlelit+atmosphere,+rough+stone+walls,+wooden+shelves,+amber+golden+lighting+casting+long+shadows,+deep+earthen+color+palette,+copper+highlights,+hyper-realistic+film+grade,+atmospheric+haze,+shallow+depth+of+field&w=1400&h=1800&type=image',
  },
];

const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="relative w-full bg-surface overflow-visible -mt-1">
      {/* Diagonal top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-24 bg-obsidian"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }}
      />

      {/* Section header */}
      <div className="relative max-w-[2400px] mx-auto pt-32 pb-16 z-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-7">
            <div className="text-lg uppercase tracking-ritual text-copper mb-6 flex items-center gap-3">
              <span className="font-display text-2xl font-extralight">02.</span>
              <span className="h-px w-10 bg-copper/60" />
              El Proceso
            </div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extralight text-bone leading-[1.02] text-balance">
              Four stages,
              <br />
              <em className="italic text-copper">nine months,</em>
              <br />
              one bottle.
            </h2>
          </div>
          <div className="col-span-12 px-4 md:col-start-9 md:col-span-3 flex items-end">
            <p className="text-lg font-extralight text-bone/60 leading-relaxed">
              No shortcuts. No additives. No copper. Just the same artesanal sequence that has produced mezcal in this valley for two centuries.
            </p>
          </div>
        </div>
      </div>

      {/* Vertical accent */}
      <div className="absolute right-6 top-32 rotate-90 origin-top-right z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/30 font-extralight">→ Arrastre</span>
      </div>

      {/* Horizontal scroll */}
      <HorizontalScroller top={80} className="relative">
        <div className="flex gap-8 px-4 md:pl-[8.33%] md:pr-32 pb-32">
          {STAGES.map((stage, i) => (
            <motion.article
              key={stage.n}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative shrink-0 w-[85vw] md:w-[640px] h-[640px] bg-obsidian overflow-hidden group"
              style={{ clipPath: 'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))' }}
            >
              <img
                src={stage.image}
                alt={stage.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-[1.04] transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/40 via-transparent to-transparent" />

              {/* Stage number — huge */}
              <div className="absolute top-8 right-8 font-display text-9xl md:text-[10rem] font-extralight text-copper/40 leading-none">
                {stage.n}
              </div>

              {/* Stage info — bottom */}
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 flex flex-col gap-3">
                <div className="text-lg uppercase tracking-[0.3em] text-copper font-extralight">{stage.label}</div>
                <h3 className="font-display text-5xl md:text-6xl font-extralight text-bone leading-none">{stage.title}</h3>

                {/* Data callout */}
                <div className="flex items-baseline gap-2 mt-3">
                  <span className="font-display text-5xl text-bone font-extralight">{stage.days}</span>
                  <span className="text-lg uppercase tracking-[0.2em] text-bone/60 font-extralight">{stage.unit}</span>
                </div>
                <div className="h-px w-16 bg-copper/40 my-2" />
                <p className="text-lg font-extralight text-bone/70 leading-relaxed max-w-md">{stage.description}</p>
              </div>

              {/* Progress dot */}
              <div className="absolute top-8 left-8 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-copper" style={{ boxShadow: '0 0 8px rgba(184,100,45,0.6)' }} />
                <span className="text-lg uppercase tracking-[0.2em] text-bone/50 font-extralight">{i + 1} / {STAGES.length}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </HorizontalScroller>

      {/* Background smoke — bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none opacity-50">
        <SmokeBackground density={8} color="184, 100, 45" />
      </div>
    </section>
  );
};

export default ProcessSection;
