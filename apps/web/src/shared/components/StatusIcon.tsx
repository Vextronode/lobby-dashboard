import type { Level } from '@lobby/contract';
import { assertNever } from '@lobby/core';
import type { ReactElement } from 'react';

export interface StatusIconProps {
  readonly level: Level;
  readonly size: number;
}

/**
 * Status shape per F01: circle with check, triangle, diamond, octagon, neutral circle.
 * The shape takes `currentColor`; the mark inside takes `--icon-cut` (the block's fill),
 * so the icon reads as a cut-out. Decorative: the status word next to it carries the meaning.
 */
export function StatusIcon({ level, size }: StatusIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {shapeFor(level)}
    </svg>
  );
}

const CUT = 'var(--icon-cut)';

function exclamation(top: number, height: number, dotY: number): ReactElement {
  return (
    <>
      <rect x="10.8" y={top} width="2.4" height={height} rx="1" fill={CUT} />
      <circle cx="12" cy={dotY} r="1.4" fill={CUT} />
    </>
  );
}

function shapeFor(level: Level): ReactElement {
  switch (level) {
    case 'GREEN':
      return (
        <>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path
            d="M6.5 12.5l3.5 3.5 7.5-8"
            fill="none"
            stroke={CUT}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case 'YELLOW':
      return (
        <>
          <path d="M12 1.5L23 21.5H1z" fill="currentColor" />
          {exclamation(8, 7.5, 18.2)}
        </>
      );
    case 'ORANGE':
      return (
        <>
          <path d="M12 .8L23.2 12 12 23.2.8 12z" fill="currentColor" />
          {exclamation(6, 8, 17.2)}
        </>
      );
    case 'RED':
      return (
        <>
          <path d="M7.5 1h9L23 7.5v9L16.5 23h-9L1 16.5v-9z" fill="currentColor" />
          {exclamation(5.5, 9, 18)}
        </>
      );
    case 'UNKNOWN':
      return (
        <>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path
            d="M9 9.2a3 3 0 1 1 4.2 2.8c-.9.4-1.2 1-1.2 1.9v.6"
            fill="none"
            stroke={CUT}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="17.6" r="1.4" fill={CUT} />
        </>
      );
    default:
      return assertNever(level);
  }
}
