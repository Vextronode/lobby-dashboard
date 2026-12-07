import type { ModuleEnvelope, Quake, WeatherDay } from '@lobby/contract';
import { formatWibDateTimeId } from '@lobby/core';
import styles from '../design/mobile.module.css';
import { WeatherIcon } from '../shared/components/WeatherIcon';
import { copy } from '../shared/copy/id';
import { staleLabel } from '../shared/stale-label';

export interface MobileWeatherQuakeProps {
  readonly weatherModule: ModuleEnvelope<readonly WeatherDay[]>;
  readonly quakeModule: ModuleEnvelope<Quake | null>;
  readonly serverTimeMs?: number | undefined;
}

const DAY_LABELS = [copy.weather.today, copy.weather.tomorrow, copy.weather.dayAfter] as const;
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

/** Weather, all three days at once on mobile (F04 R-5), and the Pangandaran quake (F05). */
export function MobileWeatherQuake({
  weatherModule,
  quakeModule,
  serverTimeMs,
}: MobileWeatherQuakeProps) {
  const days = weatherModule.data ?? [];
  const isWeatherOk = weatherModule.state === 'ok' && days.length > 0;
  // Weather never shows old data (K-A20), so only the quake can carry a stale label here.
  const stale = staleLabel(quakeModule);

  return (
    <section className={styles.card}>
      <div className={styles.cardIn}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>{copy.mobile.weatherQuakeTitle}</h2>
          {stale && <span className={styles.meta}>{stale}</span>}
        </div>

        {weatherModule.state === 'loading' ? (
          <p className={styles.text}>{copy.common.loading}</p>
        ) : isWeatherOk ? (
          <div className={styles.days}>
            {days.map((day) => (
              <div key={day.date} className={styles.day}>
                <span className={styles.dayName}>{DAY_LABELS[day.day_offset]}</span>
                <WeatherIcon icon={day.icon} size={32} />
                <span className={styles.temp}>
                  <small>Maks</small>
                  {Math.round(day.temperature_max_c).toString()}°C
                </span>
                <span className={styles.condition}>{day.condition}</span>
                <span className={styles.rain}>
                  {copy.weather.rainProb(day.rain_probability_pct)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.text}>{copy.weather.staleOrUnavailable}</p>
        )}

        <div className={styles.divider} />

        <QuakeBlock module={quakeModule} serverTimeMs={serverTimeMs} />
      </div>
    </section>
  );
}

function QuakeBlock({
  module,
  serverTimeMs,
}: {
  readonly module: ModuleEnvelope<Quake | null>;
  readonly serverTimeMs?: number | undefined;
}) {
  const { state, data, fetched_at } = module;
  if (state === 'loading') return <p className={styles.text}>{copy.common.loading}</p>;
  if (state === 'unavailable') {
    return <p className={styles.text}>{copy.quakePangandaran.unavailable}</p>;
  }
  // F05 R-6: `data: null` is a successful answer meaning no relevant quake.
  if (data === null) return <p className={styles.text}>{copy.quakePangandaran.noImpact}</p>;

  const eventTime = new Date(data.updated_at);
  const now = serverTimeMs ?? (fetched_at ? new Date(fetched_at).getTime() : 0);
  const isOlderThan24h = now > 0 && now - eventTime.getTime() > TWENTY_FOUR_HOURS_MS;

  return (
    <div className={[styles.quake, isOlderThan24h ? styles.aged : ''].filter(Boolean).join(' ')}>
      <span className={styles.magnitude}>M {data.magnitude.toFixed(1)}</span>
      <p className={styles.quakeLocation}>{data.location}</p>
      <p className={styles.quakeLine}>
        {copy.quakePangandaran.distance(data.distance_to_village_km)} ·{' '}
        {copy.quakePangandaran.depth(data.depth)}
      </p>
      <p className={styles.quakeLine}>
        {isOlderThan24h ? copy.quakePangandaran.olderThan24h : formatWibDateTimeId(eventTime)}
      </p>
      {data.potential && <p className={styles.quakeLocation}>{data.potential}</p>}
    </div>
  );
}
