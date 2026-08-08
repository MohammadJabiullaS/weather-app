export function formatTemp(value: number): string {
  return `${Math.round(value)}°`;
}

export function formatHour(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric' });
}

export function formatClockTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function formatDay(iso: string, index: number): string {
  if (index === 0) return 'Today';
  return new Date(iso).toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatUpdatedAt(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

export function windDirectionLabel(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}
