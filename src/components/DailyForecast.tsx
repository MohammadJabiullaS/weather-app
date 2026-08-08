import type { DailyWeather } from '../lib/openMeteo';
import { getCondition } from '../lib/weatherCodes';
import { WeatherIcon } from './WeatherIcon';
import { formatDay, formatTemp } from '../lib/format';

export function DailyForecast({ daily, unitSymbol }: { daily: DailyWeather; unitSymbol: string }) {
  return (
    <section>
      <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wide mb-3">7-day forecast</h2>
      <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 divide-y divide-white/10 overflow-hidden">
        {daily.time.map((t, i) => {
          const condition = getCondition(daily.weather_code[i]);
          return (
            <div key={t} className="flex items-center justify-between px-4 py-3 gap-3">
              <span className="text-white text-sm font-medium w-16 sm:w-20 shrink-0">
                {formatDay(t, i)}
              </span>
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <WeatherIcon scene={condition.scene} className="w-5 h-5 text-white shrink-0" />
                <span className="text-white/70 text-xs sm:text-sm truncate">{condition.label}</span>
              </div>
              <div className="flex items-center gap-2 text-sm shrink-0">
                <span className="text-white font-semibold">
                  {formatTemp(daily.temperature_2m_max[i])}
                  {unitSymbol}
                </span>
                <span className="text-white/50">
                  {formatTemp(daily.temperature_2m_min[i])}
                  {unitSymbol}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
