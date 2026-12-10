import type { ReactNode } from 'react';

/** One slide of the TV topic panel (F10 R-2: each topic contributes its slides in order). */
export interface TopicSlide {
  readonly key: string;
  readonly title?: string | undefined;
  readonly meta?: string | undefined;
  readonly body: ReactNode;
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
