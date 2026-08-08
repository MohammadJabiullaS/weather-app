import { Droplets, Wind, Gauge, Sun, Thermometer, CloudRain, Sunrise, Sunset } from 'lucide-react';
import type { CurrentWeather } from '../lib/openMeteo';
import { windDirectionLabel, formatTemp, formatClockTime } from '../lib/format';

interface Props {
  current: CurrentWeather;
  today: {
    uvIndexMax: number;
    precipProbabilityMax: number;
    sunrise: string;
    sunset: string;
  };
  unitSymbol: string;
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white/12 backdrop-blur-xl border border-white/20 px-4 py-3.5 flex flex-col gap-1.5">
      <div className="flex items-center gap-2 text-white/65 text-xs font-semibold uppercase tracking-wide">
        {icon}
        {label}
      </div>
      <p className="text-white text-xl font-semibold">{value}</p>
    </div>
  );
}

export function DetailsGrid({ current, today, unitSymbol }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <Stat
        icon={<Thermometer className="w-4 h-4" />}
        label="Feels like"
        value={`${formatTemp(current.apparent_temperature)}${unitSymbol}`}
      />
      <Stat
        icon={<Droplets className="w-4 h-4" />}
        label="Humidity"
        value={`${Math.round(current.relative_humidity_2m)}%`}
      />
      <Stat
        icon={<Wind className="w-4 h-4" />}
        label="Wind"
        value={`${Math.round(current.wind_speed_10m)} km/h ${windDirectionLabel(current.wind_direction_10m)}`}
      />
      <Stat
        icon={<Sun className="w-4 h-4" />}
        label="UV index"
        value={`${Math.round(today.uvIndexMax)}`}
      />
      <Stat
        icon={<CloudRain className="w-4 h-4" />}
        label="Precip. chance"
        value={`${Math.round(today.precipProbabilityMax)}%`}
      />
      <Stat
        icon={<Gauge className="w-4 h-4" />}
        label="Pressure"
        value={`${Math.round(current.surface_pressure)} hPa`}
      />
      <Stat
        icon={<Sunrise className="w-4 h-4" />}
        label="Sunrise"
        value={formatClockTime(today.sunrise)}
      />
      <Stat
        icon={<Sunset className="w-4 h-4" />}
        label="Sunset"
        value={formatClockTime(today.sunset)}
      />
    </div>
  );
}
