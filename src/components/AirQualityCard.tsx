import { Leaf } from 'lucide-react';
import type { AirQuality } from '../lib/airQuality';
import { usAqiLevel } from '../lib/airQuality';

export function AirQualityCard({ airQuality }: { airQuality: AirQuality }) {
  const level = usAqiLevel(airQuality.us_aqi);

  return (
    <div className="rounded-3xl bg-white/12 backdrop-blur-xl border border-white/20 px-5 py-4 flex items-center gap-4">
      <div
        className={`flex flex-col items-center justify-center w-16 h-16 rounded-2xl text-white shrink-0 ${level.className}`}
      >
        <span className="text-xl font-bold leading-none">{Math.round(airQuality.us_aqi)}</span>
        <span className="text-[9px] font-semibold uppercase tracking-wide opacity-90">AQI</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-white/70 text-xs font-semibold uppercase tracking-wide">
          <Leaf className="w-3.5 h-3.5" />
          Air Quality
        </div>
        <p className="text-white text-lg font-semibold leading-snug">{level.label}</p>
        <p className="text-white/70 text-sm mt-0.5">{level.advice}</p>
        <p className="text-white/50 text-xs mt-1.5">
          PM2.5 {Math.round(airQuality.pm2_5)} µg/m³ · PM10 {Math.round(airQuality.pm10)} µg/m³ · Ozone{' '}
          {Math.round(airQuality.ozone)} µg/m³
        </p>
      </div>
    </div>
  );
}
