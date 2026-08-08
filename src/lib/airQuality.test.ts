import { describe, it, expect } from 'vitest';
import { usAqiLevel } from './airQuality';

describe('usAqiLevel', () => {
  it('classifies every US AQI breakpoint boundary correctly', () => {
    expect(usAqiLevel(0).label).toBe('Good');
    expect(usAqiLevel(50).label).toBe('Good');
    expect(usAqiLevel(51).label).toBe('Moderate');
    expect(usAqiLevel(100).label).toBe('Moderate');
    expect(usAqiLevel(101).label).toBe('Unhealthy for Sensitive Groups');
    expect(usAqiLevel(150).label).toBe('Unhealthy for Sensitive Groups');
    expect(usAqiLevel(151).label).toBe('Unhealthy');
    expect(usAqiLevel(200).label).toBe('Unhealthy');
    expect(usAqiLevel(201).label).toBe('Very Unhealthy');
    expect(usAqiLevel(300).label).toBe('Very Unhealthy');
    expect(usAqiLevel(301).label).toBe('Hazardous');
    expect(usAqiLevel(500).label).toBe('Hazardous');
  });
});
