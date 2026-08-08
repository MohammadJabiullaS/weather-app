// Open-Meteo: free, keyless weather + geocoding API.
// Docs: https://open-meteo.com/en/docs  |  https://open-meteo.com/en/docs/geocoding-api

export interface GeoResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
  timezone: string;
}

export interface CurrentWeather {
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  precipitation: number;
  weather_code: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
  surface_pressure: number;
  is_day: 0 | 1;
  time: string;
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
  precipitation_probability: number[];
  is_day: number[];
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  uv_index_max: number[];
  precipitation_probability_max: number[];
  sunrise: string[];
  sunset: string[];
}

export interface ForecastResponse {
  timezone: string;
  current: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
}

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search';
// Open-Meteo has no reverse-geocoding endpoint; BigDataCloud's client-side
// reverse geocoder is free, keyless, and CORS-enabled, so it's used only to
// resolve a friendly place name for the browser's current-location coordinates.
const REVERSE_GEOCODE_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

export async function fetchForecast(
  latitude: number,
  longitude: number,
  unit: 'celsius' | 'fahrenheit',
  signal?: AbortSignal,
): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'surface_pressure',
      'is_day',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation_probability', 'is_day'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'uv_index_max',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
    ].join(','),
    temperature_unit: unit,
    wind_speed_unit: 'kmh',
    timezone: 'auto',
    forecast_days: '7',
  });

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`, { signal });
  if (!res.ok) throw new Error(`Forecast request failed: ${res.status}`);
  return res.json();
}

export async function searchCity(query: string, signal?: AbortSignal): Promise<GeoResult[]> {
  if (!query.trim()) return [];
  const params = new URLSearchParams({ name: query, count: '6', language: 'en', format: 'json' });
  const res = await fetch(`${GEOCODE_URL}?${params.toString()}`, { signal });
  if (!res.ok) throw new Error(`Geocoding request failed: ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

export async function reverseGeocodePlaceName(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<string | null> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: 'en',
  });
  const res = await fetch(`${REVERSE_GEOCODE_URL}?${params.toString()}`, { signal });
  if (!res.ok) return null;
  const data = await res.json();
  const name = data.city || data.locality || data.principalSubdivision;
  if (!name) return null;
  return data.countryName ? `${name}, ${data.countryName}` : name;
}
