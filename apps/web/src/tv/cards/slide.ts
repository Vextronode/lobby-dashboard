import type { ModuleEnvelopeMeta } from '@lobby/contract';
import { formatWibTime } from '@lobby/core';
import type { ReactNode } from 'react';
import { copy } from '../../shared/copy/id';

/** One slide of the TV topic panel (F10 R-2: each topic contributes its slides in order). */
export interface TopicSlide {
  readonly key: string;
  readonly title?: string | undefined;
  readonly meta?: string | undefined;
  readonly body: ReactNode;
}

/** "per HH.MM" while a module is stale (F12 R-4); nothing otherwise. */
export function staleLabel({ state, fetched_at }: ModuleEnvelopeMeta): string | undefined {
  if (state !== 'stale' || !fetched_at) return undefined;
  return copy.common.perHour(formatWibTime(new Date(fetched_at)));
}

/** Joins the parts of a slide's meta line that are present. */
export function joinMeta(...parts: readonly (string | undefined)[]): string | undefined {
  const present = parts.filter((part): part is string => Boolean(part));
  return present.length > 0 ? present.join(' · ') : undefined;
}

/** Class list from CSS module names, skipping absent ones. */
export function cx(...names: readonly (string | false | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}
