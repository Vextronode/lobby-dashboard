import type { Level, StatusDisplay } from '@lobby/contract';
import { formatWibTime } from '@lobby/core';
import { copy } from './copy/id';

/** Word on the status block (F01 state table; UNKNOWN per AC-F01-1). */
export const LEVEL_WORD: Readonly<Record<Level, string>> = {
  GREEN: copy.status.safe,
  YELLOW: copy.status.waspada,
  ORANGE: copy.status.siaga,
  RED: copy.status.awas,
  UNKNOWN: copy.status.dataNotCurrent,
};

/** Waspada, Siaga, Awas: the village name drops its accent colour (design v2 §8a). */
export function isAlertLevel(level: Level): boolean {
  return level === 'YELLOW' || level === 'ORANGE' || level === 'RED';
}

/** Message under the word: SIGAP's reason, or the F01 R-8 fallback (GREEN and UNKNOWN only). */
export function statusMessage({ level, reason }: StatusDisplay): string {
  if (reason) return reason;
  if (level === 'GREEN') return copy.status.noActiveAlert;
  if (level === 'UNKNOWN') return copy.status.unknown;
  return '';
}

/** Sync time, or the stale-hold notice while a level ≥ Siaga is kept on old data (F01 R-5). */
export function statusMeta({ stale_hold, last_updated_at }: StatusDisplay): string {
  if (!last_updated_at) return '';
  const time = formatWibTime(new Date(last_updated_at));
  return stale_hold ? copy.status.staleNotice(time) : `Sinkronisasi: ${time} WIB`;
}
