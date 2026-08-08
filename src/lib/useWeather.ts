import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchForecast, reverseGeocodePlaceName, type ForecastResponse } from './openMeteo';
import { fetchAirQuality, type AirQuality } from './airQuality';
import { fetchCityImage, type CityImage } from './cityImage';

export interface Location {
  name: string;
  latitude: number;
  longitude: number;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';

const LOCATION_KEY = 'skycast:location';
const UNIT_KEY = 'skycast:unit';
const REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes — keeps data "real-time" without hammering the free API

function loadStoredLocation(): Location | null {
  try {
    const raw = localStorage.getItem(LOCATION_KEY);
    return raw ? (JSON.parse(raw) as Location) : null;
  } catch {
    return null;
  }
}

function loadStoredUnit(): TemperatureUnit {
  return localStorage.getItem(UNIT_KEY) === 'fahrenheit' ? 'fahrenheit' : 'celsius';
}

export function useWeatherApp() {
  const [location, setLocationState] = useState<Location | null>(loadStoredLocation);
  const [unit, setUnitState] = useState<TemperatureUnit>(loadStoredUnit);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'ready'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [locating, setLocating] = useState(false);
  const [airQuality, setAirQuality] = useState<AirQuality | null>(null);
  const [cityImage, setCityImage] = useState<CityImage | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const aqiAbortRef = useRef<AbortController | null>(null);
  const cityImageAbortRef = useRef<AbortController | null>(null);

  const setLocation = useCallback((loc: Location) => {
    setLocationState(loc);
    localStorage.setItem(LOCATION_KEY, JSON.stringify(loc));
  }, []);

  const setUnit = useCallback((u: TemperatureUnit) => {
    setUnitState(u);
    localStorage.setItem(UNIT_KEY, u);
  }, []);

  const load = useCallback(async () => {
    if (!location) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStatus('loading');
    setError(null);
    try {
      const data = await fetchForecast(location.latitude, location.longitude, unit, controller.signal);
      setForecast(data);
      setStatus('ready');
      setLastUpdated(new Date());
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setError('Could not load weather data. Check your connection and try again.');
      setStatus('error');
    }
  }, [location, unit]);

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, [load]);

  useEffect(() => {
    const id = setInterval(load, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [load]);

  // Air quality is a nice-to-have layered on top of the main forecast, so it
  // fetches and fails independently — a down air-quality API shouldn't blank
  // out the rest of the app.
  const loadAirQuality = useCallback(async () => {
    if (!location) return;
    aqiAbortRef.current?.abort();
    const controller = new AbortController();
    aqiAbortRef.current = controller;
    try {
      const data = await fetchAirQuality(location.latitude, location.longitude, controller.signal);
      setAirQuality(data);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setAirQuality(null);
    }
  }, [location]);

  useEffect(() => {
    loadAirQuality();
    return () => aqiAbortRef.current?.abort();
  }, [loadAirQuality]);

  useEffect(() => {
    const id = setInterval(loadAirQuality, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [loadAirQuality]);

  // Best-effort city photo (via Wikipedia) — a location's photo doesn't go
  // stale like weather data, so this only re-fetches when the location
  // itself changes, not on the refresh interval.
  useEffect(() => {
    if (!location) {
      setCityImage(null);
      return;
    }
    cityImageAbortRef.current?.abort();
    const controller = new AbortController();
    cityImageAbortRef.current = controller;
    setCityImage(null);
    const [city, ...rest] = location.name.split(',').map((s) => s.trim());
    // Use every remaining part (state/region + country), not just the
    // country — "Woodstock" + "United States" alone matches the wrong
    // Woodstock; adding "Vermont" back in disambiguates correctly.
    const context = rest.length ? rest.join(' ') : undefined;
    fetchCityImage(city, context, controller.signal)
      .then((img) => setCityImage(img))
      .catch(() => setCityImage(null));
    return () => controller.abort();
  }, [location]);

  const useCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported in this browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const placeName = await reverseGeocodePlaceName(latitude, longitude).catch(() => null);
        setLocation({ name: placeName ?? 'Current location', latitude, longitude });
        setLocating(false);
      },
      () => {
        setError('Location access was denied. Search for a city instead.');
        setLocating(false);
      },
      { timeout: 10000 },
    );
  }, [setLocation]);

  return {
    location,
    setLocation,
    unit,
    setUnit,
    forecast,
    status,
    error,
    lastUpdated,
    refresh: load,
    useCurrentLocation,
    locating,
    airQuality,
    cityImage,
  };
}
