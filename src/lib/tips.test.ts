import { describe, it, expect } from 'vitest';
import { getAdvice } from './tips';
import type { Scene } from './weatherCodes';

// Neutral defaults that, on their own, fall through every rule to the
// final "cloudy" default — each test overrides just the field(s) it cares
// about, which keeps every test's intent obvious and independent of the
// others' values.
const base = {
  scene: 'overcast' as Scene,
  isDay: true,
  temperatureC: 20,
  windSpeedKmh: 10,
  uvIndexMax: 0,
  precipProbability: 0,
};

describe('getAdvice — priority order', () => {
  // The whole point of getAdvice is that severe/actionable conditions win
  // even when a "lower priority" condition is also true, so each of these
  // tests deliberately stacks a higher-priority signal with a lower one.

  it('thunderstorm wins even when also hot and windy', () => {
    const advice = getAdvice({ ...base, scene: 'thunderstorm', temperatureC: 40, windSpeedKmh: 60 });
    expect(advice.pose).toBe('storm');
  });

  it('snow wins even when also very high precip probability', () => {
    const advice = getAdvice({ ...base, scene: 'snow', precipProbability: 95 });
    expect(advice.pose).toBe('snow');
  });

  it('a rain scene triggers rain advice', () => {
    expect(getAdvice({ ...base, scene: 'rain' }).pose).toBe('rain');
  });

  it('a drizzle scene also triggers rain advice', () => {
    expect(getAdvice({ ...base, scene: 'drizzle' }).pose).toBe('rain');
  });

  it('high precip probability alone triggers rain advice, even under a plain cloudy scene', () => {
    expect(getAdvice({ ...base, scene: 'cloudy', precipProbability: 75 }).pose).toBe('rain');
  });

  it('borderline precip probability (59%) does NOT trigger rain advice', () => {
    expect(getAdvice({ ...base, scene: 'cloudy', precipProbability: 59 }).pose).not.toBe('rain');
  });

  it('fog wins over extreme heat', () => {
    expect(getAdvice({ ...base, scene: 'fog', temperatureC: 40 }).pose).toBe('fog');
  });

  it('extreme heat (>=33C) triggers hot advice', () => {
    expect(getAdvice({ ...base, temperatureC: 33 }).pose).toBe('hot');
  });

  it('extreme cold (<=2C) triggers cold advice', () => {
    expect(getAdvice({ ...base, temperatureC: 2 }).pose).toBe('cold');
  });

  it('night wins over a clear+high-UV daytime rule when it is actually dark', () => {
    const advice = getAdvice({ ...base, scene: 'clear', uvIndexMax: 9, isDay: false });
    expect(advice.pose).toBe('night');
  });

  it('clear sky + high UV during the day recommends sunscreen', () => {
    const advice = getAdvice({ ...base, scene: 'clear', uvIndexMax: 8 });
    expect(advice.pose).toBe('sunny');
    expect(advice.message.toLowerCase()).toContain('sunscreen');
  });

  it('clear sky + low UV still lands on the sunny pose (softer copy)', () => {
    expect(getAdvice({ ...base, scene: 'clear', uvIndexMax: 2 }).pose).toBe('sunny');
  });

  it('strong wind (>=35 km/h) triggers windy advice when nothing else applies', () => {
    expect(getAdvice({ ...base, windSpeedKmh: 40 }).pose).toBe('windy');
  });

  it('falls back to cloudy when no other rule matches', () => {
    expect(getAdvice(base).pose).toBe('cloudy');
  });
});
