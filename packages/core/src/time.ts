/** All display dates and times are WIB (default B24). */
export const WIB_TIME_ZONE = 'Asia/Jakarta';

const MS_PER_DAY = 86_400_000;
const MINUTES_PER_HOUR = 60;

const wibDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: WIB_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const wibClockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: WIB_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  weekday: 'short',
  hourCycle: 'h23',
});

const ISO_WEEKDAY: Readonly<Record<string, number>> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

/** WIB calendar date of an instant, `YYYY-MM-DD`. */
export function wibDateString(instant: Date): string {
  return wibDateFormatter.format(instant);
}

/** Whole days from `from` to `to`, both `YYYY-MM-DD` calendar dates. */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / MS_PER_DAY);
}

interface WibClock {
  /** ISO weekday, 1 = Monday … 7 = Sunday. */
  readonly weekday: number;
  readonly hour: number;
  readonly minute: number;
}

/** Weekday and wall-clock time of an instant in WIB. */
export function wibClock(instant: Date): WibClock {
  const parts = wibClockFormatter.formatToParts(instant);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((candidate) => candidate.type === type)?.value ?? '';
  const weekday = ISO_WEEKDAY[part('weekday')];
  if (weekday === undefined) throw new Error('Unexpected weekday from Intl.DateTimeFormat');
  return { weekday, hour: Number(part('hour')), minute: Number(part('minute')) };
}

/** `HH.MM` in WIB, as used on screen and in messages, e.g. "14.05". */
export function formatWibTime(instant: Date): string {
  const { hour, minute } = wibClock(instant);
  return `${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')}`;
}

/** Minutes since WIB midnight. */
export function wibMinutesOfDay(instant: Date): number {
  const { hour, minute } = wibClock(instant);
  return hour * MINUTES_PER_HOUR + minute;
}

const INDONESIA_MONTHS: readonly string[] = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const INDONESIA_DAYS: readonly string[] = [
  '',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
  'Minggu',
];

/** Indonesian formatted date in WIB, e.g. "16 Okt 2026". */
export function formatWibDateId(instant: Date): string {
  const dateStr = wibDateString(instant);
  const parts = dateStr.split('-');
  const year = parts[0] ?? '';
  const monthIdx = Number(parts[1] ?? 1) - 1;
  const day = Number(parts[2] ?? 1);
  const monthName = INDONESIA_MONTHS[monthIdx] ?? '';
  return `${day.toString()} ${monthName} ${year}`.trim();
}

/** Full Indonesian formatted date & time in WIB (F05 R-4), e.g. "Kamis, 16 Okt 2026 · 14.05 WIB". */
export function formatWibDateTimeId(instant: Date): string {
  const { weekday } = wibClock(instant);
  const dayName = INDONESIA_DAYS[weekday] ?? '';
  const dateText = formatWibDateId(instant);
  const timeText = formatWibTime(instant);
  return `${dayName}, ${dateText} · ${timeText} WIB`;
}

/** Calendar month `YYYY-MM` as shown on screen, e.g. "2026-11" → "Nov 2026". */
export function formatMonthId(month: string): string {
  const [year = '', monthNumber = ''] = month.split('-');
  return `${INDONESIA_MONTHS[Number(monthNumber) - 1] ?? ''} ${year}`.trim();
}

/** Calendar date `YYYY-MM-DD` without the year, e.g. "2026-10-06" → "6 Okt". */
export function formatDayMonthId(date: string): string {
  const [, monthNumber = '', day = ''] = date.split('-');
  return `${Number(day).toString()} ${INDONESIA_MONTHS[Number(monthNumber) - 1] ?? ''}`.trim();
}
