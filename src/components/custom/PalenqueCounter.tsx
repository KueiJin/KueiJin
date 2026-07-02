import React from 'react';
import CountUp from '@/components/ui/count-up';

interface Props {
  to: number;
  label: string;
  prefix?: string;
  suffix?: string;
}

const PalenqueCounter: React.FC<Props> = ({ to, label, prefix = '', suffix = '' }) => {
  return (
    <div id={`counter-${label.replace(/\s/g, '-').toLowerCase()}`} className="flex flex-col gap-2">
      <div className="flex items-baseline gap-1">
        {prefix && <span className="font-display text-3xl font-extralight text-copper">{prefix}</span>}
        <CountUp to={to} duration={2.4} className="font-display text-7xl md:text-8xl font-extralight text-bone leading-none" />
        {suffix && <span className="font-display text-3xl font-extralight text-copper">{suffix}</span>}
      </div>
      <div className="h-px w-12 bg-copper/40" />
      <span className="text-lg uppercase tracking-[0.2em] text-bone/50 font-extralight">{label}</span>
    </div>
  );
};

export default PalenqueCounter;
