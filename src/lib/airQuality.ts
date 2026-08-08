// Open-Meteo Air Quality API: free, keyless, separate host from the
// forecast API. Docs: https://open-meteo.com/en/docs/air-quality-api
// Non-commercial free tier — same license terms as the forecast API.

export interface AirQuality {
  time: string;
  us_aqi: number;
  european_aqi: number;
  pm2_5: number;
  pm10: number;
  ozone: number;
}

const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

export async function fetchAirQuality(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<AirQuality> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: ['us_aqi', 'european_aqi', 'pm2_5', 'pm10', 'ozone'].join(','),
    timezone: 'auto',
  });

  const res = await fetch(`${AIR_QUALITY_URL}?${params.toString()}`, { signal });
  if (!res.ok) throw new Error(`Air quality request failed: ${res.status}`);
  const data = await res.json();
  return data.current;
}

export interface AqiLevel {
  label: string;
  advice: string;
  className: string;
}

// US AQI breakpoints — https://www.airnow.gov/aqi/aqi-basics/
export function usAqiLevel(aqi: number): AqiLevel {
  if (aqi <= 50) return { label: 'Good', advice: 'Air quality is great — enjoy the outdoors.', className: 'bg-emerald-400/90' };
  if (aqi <= 100) return { label: 'Moderate', advice: 'Air quality is acceptable for most people.', className: 'bg-yellow-400/90' };
  if (aqi <= 150) {
    return {
      label: 'Unhealthy for Sensitive Groups',
      advice: 'Sensitive groups should limit prolonged outdoor exertion.',
      className: 'bg-orange-400/90',
    };
  }
  if (aqi <= 200) return { label: 'Unhealthy', advice: 'Consider limiting time outdoors today.', className: 'bg-rose-500/90' };
  if (aqi <= 300) return { label: 'Very Unhealthy', advice: 'Avoid prolonged outdoor exertion.', className: 'bg-purple-500/90' };
  return { label: 'Hazardous', advice: 'Stay indoors if you can — air quality is hazardous.', className: 'bg-red-800/90' };
}
