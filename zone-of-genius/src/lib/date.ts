/** Local calendar date as YYYY-MM-DD (not UTC, so 11 p.m. stays "today"). */
export function localDateString(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number);
  return localDateString(new Date(y, m - 1, d + days));
}

export function formatDayTitle(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

/** "06:00:00" -> "6:00", "16:30:00" -> "16:30". Null means any time. */
export function formatTime(t: string | null): string {
  if (!t) return 'Any time';
  const [h, m] = t.split(':');
  return `${Number(h)}:${m}`;
}

/** Minutes since midnight for "HH:MM:SS". */
export function minutesOf(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}
