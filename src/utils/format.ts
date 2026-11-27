export function formatComma(num: number): string {
  return Math.floor(num).toLocaleString('en-US');
}

export function formatCompact(num: number): string {
  if (num >= 1_000_000_000) {
    const val = num / 1_000_000_000;
    return `${Number.isInteger(val) ? val : val.toFixed(1)}B`;
  }
  if (num >= 1_000_000) {
    const val = num / 1_000_000;
    return `${Number.isInteger(val) ? val : val.toFixed(1)}M`;
  }
  if (num >= 1_000) {
    const val = num / 1_000;
    return `${Number.isInteger(val) ? val : val.toFixed(1)}K`;
  }
  return String(Math.floor(num));
}

export function toTenDigits(pool: number): string[] {
  const clamped = Math.max(0, Math.min(9_999_999_999, Math.floor(pool)));
  return String(clamped).padStart(10, '0').split('');
}

export function formatCountdownToUtcMidnight(): string {
  const now = new Date();
  const utcHours = now.getUTCHours();
  const utcMins = now.getUTCMinutes();
  const utcSecs = now.getUTCSeconds();
  const totalSecLeft = 24 * 3600 - 1 - (utcHours * 3600 + utcMins * 60 + utcSecs);
  const clamped = Math.max(0, totalSecLeft);
  const h = String(Math.floor(clamped / 3600)).padStart(2, '0');
  const m = String(Math.floor((clamped % 3600) / 60)).padStart(2, '0');
  const s = String(clamped % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}
