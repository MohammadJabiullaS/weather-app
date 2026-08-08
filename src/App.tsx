import { useState } from 'react';
import { CloudSun, RefreshCw, PawPrint } from 'lucide-react';
import { Scene } from './components/Scene';
import { RoamingAnimal } from './components/RoamingAnimal';
import { SearchBar } from './components/SearchBar';
import { AdviceCard } from './components/AdviceCard';
import { DetailsGrid } from './components/DetailsGrid';
import { AirQualityCard } from './components/AirQualityCard';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { WeatherIcon } from './components/WeatherIcon';
import { useWeatherApp } from './lib/useWeather';
import { getCondition } from './lib/weatherCodes';
import { getAdvice } from './lib/tips';
import { formatTemp, formatUpdatedAt } from './lib/format';

function App() {
  const {
    location,
    setLocation,
    unit,
    setUnit,
    forecast,
    status,
    error,
    lastUpdated,
    refresh,
    useCurrentLocation,
    locating,
    airQuality,
    cityImage,
  } = useWeatherApp();

  // Off by default — a clean, data-first UI is the professional default;
  // the roaming companion animal is an explicit, discoverable opt-in rather
  // than a constant animation competing with the weather data.
  const [showCompanion, setShowCompanion] = useState(() => localStorage.getItem('skycast:companion') === 'true');
  const toggleCompanion = () => {
    setShowCompanion((prev) => {
      const next = !prev;
      localStorage.setItem('skycast:companion', String(next));
      return next;
    });
  };

  const unitSymbol = unit === 'celsius' ? 'C' : 'F';
  const condition = forecast ? getCondition(forecast.current.weather_code) : null;
  const isDay = forecast ? forecast.current.is_day === 1 : true;

  const advice =
    forecast && condition
      ? getAdvice({
          scene: condition.scene,
          isDay,
          temperatureC: unit === 'celsius' ? forecast.current.temperature_2m : ((forecast.current.temperature_2m - 32) * 5) / 9,
          windSpeedKmh: forecast.current.wind_speed_10m,
          uvIndexMax: forecast.daily.uv_index_max[0] ?? 0,
          precipProbability: forecast.daily.precipitation_probability_max[0] ?? 0,
        })
      : null;

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10">
        <Scene scene={condition?.scene ?? 'clear'} isDay={isDay} pose={advice?.pose} />
        {advice && showCompanion && <RoamingAnimal pose={advice.pose} />}
      </div>

      <div className="min-h-screen flex flex-col">
        <header className="px-4 sm:px-6 pt-6 pb-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between max-w-3xl w-full mx-auto">
          <a href="/" className="flex items-center gap-2 text-white shrink-0" aria-label="SkyCast home">
            <CloudSun className="w-7 h-7" />
            <span className="text-xl font-bold tracking-tight">SkyCast</span>
          </a>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <SearchBar onSelect={setLocation} onUseLocation={useCurrentLocation} locating={locating} />
            <button
              type="button"
              onClick={toggleCompanion}
              aria-pressed={showCompanion}
              title={showCompanion ? 'Hide companion animal' : 'Show companion animal'}
              className={`flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-xl border transition cursor-pointer shrink-0 ${
                showCompanion
                  ? 'bg-white text-sky-700 border-white/25'
                  : 'bg-white/15 text-white/80 hover:text-white border-white/25'
              }`}
            >
              <PawPrint className="w-4 h-4" />
            </button>
            <div className="flex items-center rounded-full bg-white/15 backdrop-blur-xl border border-white/25 p-0.5 shrink-0">
              {(['celsius', 'fahrenheit'] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold cursor-pointer transition ${
                    unit === u ? 'bg-white text-sky-700' : 'text-white/80 hover:text-white'
                  }`}
                  aria-pressed={unit === u}
                >
                  {u === 'celsius' ? '°C' : '°F'}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 pb-10 max-w-3xl w-full mx-auto flex flex-col gap-6">
          {!location && (
            <div className="mt-10 text-center rounded-3xl bg-white/12 backdrop-blur-xl border border-white/20 px-6 py-12">
              <CloudSun className="w-12 h-12 text-white/80 mx-auto mb-4" />
              <p className="text-white text-lg font-semibold">Search for a city or share your location</p>
              <p className="text-white/70 text-sm mt-1">Get real-time weather with live animated conditions.</p>
            </div>
          )}

          {location && status === 'loading' && !forecast && (
            <div className="mt-10 text-center text-white/80">Loading weather for {location.name}…</div>
          )}

          {error && (
            <div className="rounded-2xl bg-rose-500/20 border border-rose-300/40 text-white px-4 py-3 text-sm">
              {error}
            </div>
          )}

          {location && forecast && condition && advice && (
            <>
              <section className="text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-2 text-shadow-soft">
                <div className="flex items-center gap-4 justify-center sm:justify-start">
                  {cityImage && (
                    <img
                      src={cityImage.url}
                      alt={`Photo of ${cityImage.title}`}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-white/30 shadow-lg shrink-0"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <div>
                    <p className="text-white/90 text-lg sm:text-xl font-semibold leading-snug mb-2">{location.name}</p>
                    <div className="flex items-center gap-3 justify-center sm:justify-start">
                      <WeatherIcon scene={condition.scene} isDay={isDay} className="w-12 h-12 text-white" />
                      <span className="text-white text-6xl font-bold tracking-tight">
                        {formatTemp(forecast.current.temperature_2m)}
                        {unitSymbol}
                      </span>
                    </div>
                    <p className="text-white/85 text-base">{condition.label}</p>
                  </div>
                </div>
                <div className="flex flex-col items-center sm:items-end gap-2 text-white/70 text-xs">
                  {lastUpdated && <span>Updated {formatUpdatedAt(lastUpdated)}</span>}
                  <button
                    type="button"
                    onClick={() => refresh()}
                    disabled={status === 'loading'}
                    className="flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-3 py-1.5 text-white cursor-pointer transition disabled:cursor-wait"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${status === 'loading' ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>
              </section>

              <AdviceCard advice={advice} />

              <DetailsGrid
                current={forecast.current}
                today={{
                  uvIndexMax: forecast.daily.uv_index_max[0] ?? 0,
                  precipProbabilityMax: forecast.daily.precipitation_probability_max[0] ?? 0,
                  sunrise: forecast.daily.sunrise[0],
                  sunset: forecast.daily.sunset[0],
                }}
                unitSymbol={unitSymbol}
              />

              {airQuality && <AirQualityCard airQuality={airQuality} />}

              <HourlyForecast hourly={forecast.hourly} unitSymbol={unitSymbol} />
              <DailyForecast daily={forecast.daily} unitSymbol={unitSymbol} />
            </>
          )}
        </main>

        <footer className="px-6 py-4 text-center text-white/50 text-xs">
          Weather data from{' '}
          <a href="https://open-meteo.com" target="_blank" rel="noreferrer" className="underline">
            Open-Meteo
          </a>
          {cityImage && (
            <>
              {' '}
              · City photo:{' '}
              <a href={cityImage.pageUrl} target="_blank" rel="noreferrer" className="underline">
                {cityImage.title}
              </a>{' '}
              on Wikipedia
            </>
          )}
        </footer>
      </div>
    </div>
  );
}

export default App;
