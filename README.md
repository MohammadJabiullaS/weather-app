# SkyCast

Real-time weather with a personality. SkyCast shows live, location-based weather in an animated sky scene that actually matches current conditions (drifting clouds, falling rain/snow, rolling fog, lightning, aurora, heat shimmer), paired with an original illustrated animal mascot that changes per condition and visibly acts out its own advice — sunglasses and a sunscreen bottle on a sunny day, an umbrella in the rain, a scarf and mittens in the snow, and so on.

Built as a 100% static, client-side app: no backend, no database, and **no API keys anywhere** — every data source used is free and keyless, which is what keeps the whole thing deployable to any static host with zero server-side configuration.

## Features

- **Real-time current conditions**: temperature, feels-like, humidity, wind (speed + direction), pressure, UV index, precipitation chance, sunrise/sunset — auto-refreshes every 10 minutes, plus a manual refresh button.
- **Animated weather scenes**: the full-page background changes per condition and time of day — sun, moon and stars, drifting clouds, rain, snow, fog, thunderstorm with lightning, a warm desert palette with heat-shimmer for extreme heat, and aurora ribbons for clear, freezing nights.
- **10 animal mascots, one per weather mood** — each an original hand-built SVG (gradient-shaded, not flat), not a character wearing generic gear:

  | Condition | Animal | Accessory acting out the advice |
  |---|---|---|
  | Desert heat | Fennec Fox | Sunglasses + water canteen |
  | Pleasant/clear | Red Fox | Sunglasses + a sunscreen bottle mid-squeeze |
  | Rain | Tree Frog | A small umbrella |
  | Thunderstorm | Wolf | A rain cloak |
  | Snow | Polar Bear | Hat, scarf, and mittens |
  | Freezing / polar night | Reindeer | A scarf, under animated aurora |
  | Fog | Deer | A glowing lantern, fading into the mist |
  | Strong wind | Falcon | A fluttering bandana, flying across the sky |
  | Overcast | Sheep | A light bandana (its wool *is* the jacket) |
  | Clear night | Owl | A cozy shawl |

  Each mascot has a full idle animation set (ear twitches, tail swishes, blinking, breathing) plus a real walking/flying gait (legs stepping, wings flapping) used by the optional "roaming companion" — a small, deliberately subtle animal that wanders the background. It's **off by default** (toggle in the header) so the default experience stays clean and data-first; when enabled it's small, slow, and translucent rather than competing with the weather data for attention.
- **Air quality**: US AQI + European AQI, PM2.5, PM10, ozone, with a plain-language health note ("Good" → "Hazardous").
- **City photo**: a real photo of the searched location, sourced from Wikipedia — best-effort (major cities are reliable, small towns sometimes have no match, and it degrades gracefully with no broken-image state either way).
- **Search & geolocation**: debounced city autocomplete, keyboard-navigable, plus a "use my location" button.
- **°C/°F toggle**, all preferences (location, unit, companion visibility) persisted in `localStorage`.
- **Resilient by design**: a top-level error boundary catches any render crash and shows a friendly fallback instead of a blank page; the air quality and city-photo fetches are independent of the main forecast fetch, so if either of those free third-party APIs is ever down, the core weather experience keeps working.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Vitest for tests
- No UI framework beyond Tailwind, no state management library — plain hooks (state lives in `lib/useWeather.ts`)
- No images/fonts/icons downloaded as assets — all weather icons, scene animations, and mascots are hand-coded SVG/CSS; only the optional city-photo thumbnail loads an external image

## Free APIs used

All confirmed to work with **no API key or account required**:

| Purpose | Provider | Notes |
|---|---|---|
| Weather forecast (current/hourly/daily) | [Open-Meteo](https://open-meteo.com) | ~10,000 requests/day, free for **non-commercial** use — see licensing note below |
| City search (geocoding) | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) | Same terms as above |
| Air quality (AQI, PM2.5/PM10, ozone) | [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) | Same terms as above, separate host |
| Reverse geocoding (for "use my location") | [BigDataCloud](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) | Client-side reverse geocoder; Open-Meteo has no reverse-geocoding endpoint of its own |
| City photo | Wikipedia (MediaWiki search + REST summary APIs) | Best-effort; attribution shown in the footer per Wikimedia's licensing norms |

**Licensing note**: Open-Meteo's free tier is for non-commercial use. This app is fine as a personal project or portfolio piece as-is; if it's ever turned into a monetized product, check Open-Meteo's commercial terms first.

## Project structure

```
src/
  App.tsx                 — page layout & top-level state wiring
  main.tsx                — entry point, wraps App in ErrorBoundary
  components/
    Scene.tsx              — animated sky background (clouds, rain, snow, fog, lightning, aurora...)
    Mascot.tsx              — all 10 animal SVGs + their accessories and animations
    RoamingAnimal.tsx       — the opt-in background-wandering copy of the mascot
    AdviceCard.tsx          — the card pairing the mascot with its weather-specific tip
    SearchBar.tsx           — debounced city autocomplete + geolocation button
    DetailsGrid.tsx         — feels-like/humidity/wind/UV/pressure/sunrise/sunset tiles
    AirQualityCard.tsx      — AQI card
    HourlyForecast.tsx / DailyForecast.tsx
    WeatherIcon.tsx          — small weather glyphs used in forecast strips
    ErrorBoundary.tsx        — top-level crash fallback
  lib/
    openMeteo.ts             — forecast + geocoding API client
    airQuality.ts            — air quality API client + AQI level classification
    cityImage.ts             — Wikipedia city photo lookup
    weatherCodes.ts           — WMO weather code → scene/label mapping
    tips.ts                  — the priority-ordered advice logic (condition → mascot pose → message)
    animals.ts               — mascot pose → animal name/archetype metadata
    useWeather.ts             — the app's central hook: fetching, refresh interval, localStorage persistence
    format.ts                — display formatting helpers
```

## Develop

```bash
npm install
npm run dev
```

## Test

```bash
npm test
```

Vitest, covering the pure logic: weather-code → scene mapping, the advice priority ladder (`getAdvice` — the rule that a thunderstorm always outranks "it's also hot," etc.), formatting helpers, and AQI level classification.

## Build

```bash
npm run build
npm run preview
```

Outputs a static `dist/` folder — deploy it to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static host. No server-side config, no environment variables, no secrets needed.

## Known limitations

- City photo matching is best-effort (Wikipedia search-based); small towns may show no photo or an imperfect match.
- No automated end-to-end/UI tests yet — only the pure logic functions have test coverage.
- No CI pipeline configured yet (tests/build currently run manually).
