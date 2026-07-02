import React from 'react';
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards';
import LogoLoop from '@/components/ui/logo-loop';
import { motion } from 'motion/react';

const QUOTES = [
  {
    quote: 'A clay-pot mezcal of staggering depth. Tierra Negra is one of the most quietly confident spirits leaving Oaxaca right now.',
    name: 'PUNCH',
    title: 'Best Mezcal of 2024',
  },
  {
    quote: 'Don Tomás makes mezcal the way it has always been made — and the result tastes like a place, not a product.',
    name: 'Eater',
    title: 'Spirits Critic',
  },
  {
    quote: 'You can taste the volcanic soil and the eight days of smoke in every drop. This is single-village mezcal at its purest.',
    name: "The World's 50 Best",
    title: '2024 Recommendation',
  },
  {
    quote: 'A reminder of what artisanal really means. Tierra Negra is the antidote to industrial mezcal.',
    name: 'Imbibe',
    title: 'Editor Pick',
  },
  {
    quote: 'Layered, mineral, and honest. The kind of bottle that quietly ruins everything else on the shelf for you.',
    name: 'Wine Enthusiast',
    title: '96 Points',
  },
];

const LOGOS = [
  { node: <span className="font-display text-3xl font-extralight tracking-wide">PUNCH</span> },
  { node: <span className="font-display text-3xl italic font-extralight">Eater</span> },
  { node: <span className="font-display text-3xl font-extralight tracking-ritual">IMBIBE</span> },
  { node: <span className="font-display text-3xl font-extralight tracking-[0.18em]">50·BEST</span> },
  { node: <span className="font-display text-3xl italic font-extralight">Wine Enthusiast</span> },
  { node: <span className="font-display text-3xl font-extralight tracking-[0.2em]">SAVEUR</span> },
  { node: <span className="font-display text-3xl italic font-extralight">Bon Appétit</span> },
];

const PressSection: React.FC = () => {
  return (
    <section id="press" className="relative w-full bg-surface py-32 md:py-40 overflow-hidden">
      {/* Floating quote mark counterweight */}
      <div className="absolute right-12 top-12 pointer-events-none z-0 hidden lg:block">
        <span className="font-display text-[20rem] font-extralight text-copper/[0.06] leading-none">"</span>
      </div>

      {/* Vertical accent */}
      <div className="absolute right-6 bottom-32 rotate-90 origin-bottom-right z-10 pointer-events-none">
        <span className="text-lg uppercase tracking-[0.4em] text-bone/25 font-extralight">Voices</span>
      </div>

      <div className="max-w-[2400px] mx-auto relative">
        {/* Header */}
        <div className="grid grid-cols-12 mb-16">
          <div className="col-span-12 px-4 md:col-start-2 md:col-span-5">
            <div className="text-lg uppercase tracking-ritual text-copper mb-6 flex items-center gap-3">
              <span className="font-display text-2xl font-extralight">04.</span>
              <span className="h-px w-10 bg-copper/60" />
              En la Prensa
            </div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extralight text-bone leading-[1.02] text-balance">
              Praise from <em className="italic text-copper">those who pour</em> the rest.
            </h2>
          </div>
          <div className="col-span-12 px-4 md:col-start-9 md:col-span-3 flex items-end">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-6xl font-extralight text-copper">96</span>
              <span className="text-lg uppercase tracking-[0.2em] text-bone/60 font-extralight">/ 100</span>
              <span className="text-lg font-extralight text-bone/50 ml-3">Wine Enthusiast</span>
            </div>
          </div>
        </div>
      </div>

      {/* Logo loop — full bleed */}
      <div className="relative my-16 border-y border-bone/10 py-10">
        <LogoLoop logos={LOGOS} speed={45} gap={80} fadeOut fadeOutColor="#1A1410" logoHeight={36} pauseOnHover />
      </div>

      <div className="max-w-[2400px] mx-auto relative mt-16">
        {/* Quotes carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-12"
        >
          <div className="col-span-12 px-0 md:col-start-2 md:col-span-10">
            <InfiniteMovingCards items={QUOTES} direction="left" speed="slow" pauseOnHover className="max-w-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PressSection;
