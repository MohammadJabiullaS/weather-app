// WMO Weather interpretation codes, as used by Open-Meteo.
// https://open-meteo.com/en/docs (see "WMO Weather interpretation codes")

export type Scene =
  | 'clear'
  | 'cloudy'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm';

export interface ConditionInfo {
  label: string;
  scene: Scene;
}

const CODE_MAP: Record<number, ConditionInfo> = {
  0: { label: 'Clear sky', scene: 'clear' },
  1: { label: 'Mostly clear', scene: 'clear' },
  2: { label: 'Partly cloudy', scene: 'cloudy' },
  3: { label: 'Overcast', scene: 'overcast' },
  45: { label: 'Fog', scene: 'fog' },
  48: { label: 'Depositing rime fog', scene: 'fog' },
  51: { label: 'Light drizzle', scene: 'drizzle' },
  53: { label: 'Drizzle', scene: 'drizzle' },
  55: { label: 'Dense drizzle', scene: 'drizzle' },
  56: { label: 'Freezing drizzle', scene: 'drizzle' },
  57: { label: 'Dense freezing drizzle', scene: 'drizzle' },
  61: { label: 'Slight rain', scene: 'rain' },
  63: { label: 'Rain', scene: 'rain' },
  65: { label: 'Heavy rain', scene: 'rain' },
  66: { label: 'Freezing rain', scene: 'rain' },
  67: { label: 'Heavy freezing rain', scene: 'rain' },
  71: { label: 'Slight snow', scene: 'snow' },
  73: { label: 'Snow', scene: 'snow' },
  75: { label: 'Heavy snow', scene: 'snow' },
  77: { label: 'Snow grains', scene: 'snow' },
  80: { label: 'Slight rain showers', scene: 'rain' },
  81: { label: 'Rain showers', scene: 'rain' },
  82: { label: 'Violent rain showers', scene: 'rain' },
  85: { label: 'Slight snow showers', scene: 'snow' },
  86: { label: 'Heavy snow showers', scene: 'snow' },
  95: { label: 'Thunderstorm', scene: 'thunderstorm' },
  96: { label: 'Thunderstorm w/ hail', scene: 'thunderstorm' },
  99: { label: 'Thunderstorm w/ heavy hail', scene: 'thunderstorm' },
};

export function getCondition(code: number): ConditionInfo {
  return CODE_MAP[code] ?? { label: 'Unknown', scene: 'cloudy' };
}
