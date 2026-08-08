import { Mascot } from './Mascot';
import type { Advice } from '../lib/tips';
import { ANIMAL_INFO } from '../lib/animals';

export function AdviceCard({ advice }: { advice: Advice }) {
  const animal = ANIMAL_INFO[advice.pose];
  return (
    <div className="flex items-center gap-3 sm:gap-5 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 px-4 py-4 sm:px-6 sm:py-5 shadow-lg animate-pop-in">
      <div className="flex flex-col items-center shrink-0">
        <Mascot pose={advice.pose} className="w-24 h-24 sm:w-32 sm:h-32" />
        <span className="text-white/60 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-center leading-tight">
          {animal.name}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-white/70 text-xs sm:text-sm font-semibold uppercase tracking-wide">
          {advice.headline}
        </p>
        <p className="text-white text-base sm:text-lg font-medium leading-snug mt-1">{advice.message}</p>
      </div>
    </div>
  );
}
