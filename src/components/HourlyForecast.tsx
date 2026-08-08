import type { HourlyWeather } from '../lib/openMeteo';
import { getCondition } from '../lib/weatherCodes';
import { WeatherIcon } from './WeatherIcon';
import { formatHour, formatTemp } from '../lib/format';

export function HourlyForecast({ hourly, unitSymbol }: { hourly: HourlyWeather; unitSymbol: string }) {
  const now = Date.now();
  const startIndex = Math.max(
    0,
    hourly.time.findIndex((t) => new Date(t).getTime() >= now),
  );
  const slice = hourly.time
    .map((t, i) => ({
      time: t,
      temp: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
      isDay: hourly.is_day[i] === 1,
    }))
    .slice(startIndex, startIndex + 24);

  return (
    <section>
      <h2 className="text-white/80 text-sm font-semibold uppercase tracking-wide mb-3">24-hour forecast</h2>
      <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2 -mx-1 px-1">
        {slice.map((h, i) => {
          const condition = getCondition(h.code);
          return (
            <div
              key={h.time}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 px-3.5 py-3 min-w-[64px] shrink-0"
            >
              <span className="text-white/70 text-xs font-medium">
                {i === 0 ? 'Now' : formatHour(h.time)}
              </span>
              <WeatherIcon scene={condition.scene} isDay={h.isDay} className="w-6 h-6 text-white" />
              <span className="text-white text-sm font-semibold">
                {formatTemp(h.temp)}
                {unitSymbol}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
