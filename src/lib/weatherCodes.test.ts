import { describe, it, expect } from 'vitest';
import { getCondition } from './weatherCodes';

describe('getCondition', () => {
  it('maps clear sky (code 0) to the clear scene', () => {
    expect(getCondition(0)).toEqual({ label: 'Clear sky', scene: 'clear' });
  });

  it('maps all thunderstorm codes to the thunderstorm scene', () => {
    for (const code of [95, 96, 99]) {
      expect(getCondition(code).scene).toBe('thunderstorm');
    }
  });

  it('maps all rain and rain-shower codes to the rain scene', () => {
    for (const code of [61, 63, 65, 66, 67, 80, 81, 82]) {
      expect(getCondition(code).scene).toBe('rain');
    }
  });

  it('maps all snow and snow-shower codes to the snow scene', () => {
    for (const code of [71, 73, 75, 77, 85, 86]) {
      expect(getCondition(code).scene).toBe('snow');
    }
  });

  it('maps drizzle codes to the drizzle scene, distinct from rain', () => {
    for (const code of [51, 53, 55, 56, 57]) {
      expect(getCondition(code).scene).toBe('drizzle');
    }
  });

  it('maps fog codes to the fog scene', () => {
    expect(getCondition(45).scene).toBe('fog');
    expect(getCondition(48).scene).toBe('fog');
  });

  it('falls back to an "Unknown" cloudy scene for an unrecognized code', () => {
    expect(getCondition(12345)).toEqual({ label: 'Unknown', scene: 'cloudy' });
  });
});
