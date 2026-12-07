import type { WeatherIcon as WeatherIconId } from '@lobby/contract';
import { assertNever } from '@lobby/core';
import type { ReactElement } from 'react';

export interface WeatherIconProps {
  readonly icon: WeatherIconId;
  readonly size: number;
}

const SUN = '#f2b83a';
const DROP = 'var(--series-1)';

const CLOUD = 'M12 38a9 9 0 0 1 1.2-17.9A12 12 0 0 1 36 21a8.5 8.5 0 0 1 0 17z';
const CLOUD_HIGH = 'M12 30a8.5 8.5 0 0 1 1.1-16.9A11.5 11.5 0 0 1 35 14a8 8 0 0 1 0 16z';

/**
 * Weather icon per F04 R-3 (one per `WeatherIcon` value). Clouds take `currentColor`.
 * Decorative: the condition text next to it carries the meaning.
 */
export function WeatherIcon({ icon, size }: WeatherIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {shapeFor(icon)}
    </svg>
  );
}

function drops(xs: readonly number[], length: number): ReactElement {
  return (
    <path
      d={xs.map((x) => `M${x.toString()} 35l-2 ${length.toString()}`).join('')}
      stroke={DROP}
      strokeWidth="3"
      strokeLinecap="round"
    />
  );
}

function shapeFor(icon: WeatherIconId): ReactElement {
  switch (icon) {
    case 'sun':
      return (
        <>
          <circle cx="24" cy="24" r="10" fill={SUN} />
          <path
            d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"
            stroke={SUN}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      );
    case 'sun-cloud':
      return (
        <>
          <circle cx="17" cy="17" r="9" fill={SUN} />
          <path d="M14 38a8 8 0 0 1 1-15.9A11 11 0 0 1 36 24a7 7 0 0 1 0 14z" fill="currentColor" />
        </>
      );
    case 'cloud':
      return <path d={CLOUD} fill="currentColor" />;
    case 'fog':
      return (
        <>
          <path d={CLOUD_HIGH} fill="currentColor" />
          <path d="M8 36h32M12 42h24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'drizzle':
      return (
        <>
          <path d={CLOUD_HIGH} fill="currentColor" />
          {drops([18, 30], 4)}
        </>
      );
    case 'rain':
      return (
        <>
          <path d={CLOUD_HIGH} fill="currentColor" />
          {drops([16, 24, 32], 6)}
        </>
      );
    case 'rain-heavy':
      return (
        <>
          <path d={CLOUD_HIGH} fill="currentColor" />
          {drops([13, 20, 27, 34], 9)}
        </>
      );
    case 'storm':
      return (
        <>
          <path d={CLOUD_HIGH} fill="currentColor" />
          <path d="M26 30l-6 9h6l-3 7 9-11h-6l3-5z" fill={SUN} />
        </>
      );
    default:
      return assertNever(icon);
  }
}
