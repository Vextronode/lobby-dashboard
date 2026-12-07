import type { ModuleEnvelopeMeta } from '@lobby/contract';
import { formatWibTime } from '@lobby/core';
import { copy } from './copy/id';

/** "per HH.MM" while a module is stale (F12 R-4); nothing otherwise. */
export function staleLabel({ state, fetched_at }: ModuleEnvelopeMeta): string | undefined {
  if (state !== 'stale' || !fetched_at) return undefined;
  return copy.common.perHour(formatWibTime(new Date(fetched_at)));
}
