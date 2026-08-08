import { describe, it, expect } from 'vitest';
import { formatTemp, windDirectionLabel } from './format';

describe('formatTemp', () => {
  it('rounds to the nearest whole degree and appends the ° symbol', () => {
    expect(formatTemp(21.4)).toBe('21°');
    expect(formatTemp(21.5)).toBe('22°');
  });

  it('handles negative temperatures', () => {
    expect(formatTemp(-3.6)).toBe('-4°');
  });
});

describe('windDirectionLabel', () => {
  it('maps the four cardinal directions', () => {
    expect(windDirectionLabel(0)).toBe('N');
    expect(windDirectionLabel(90)).toBe('E');
    expect(windDirectionLabel(180)).toBe('S');
    expect(windDirectionLabel(270)).toBe('W');
  });

  it('wraps 360 degrees back around to N', () => {
    expect(windDirectionLabel(360)).toBe('N');
  });

  it('rounds an in-between angle to the nearest 45-degree compass point', () => {
    expect(windDirectionLabel(40)).toBe('NE');
    expect(windDirectionLabel(50)).toBe('NE');
  });
});
