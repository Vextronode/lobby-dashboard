import type { ModuleEnvelope, Quake } from '@lobby/contract';
import { formatWibDateTimeId } from '@lobby/core';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';

export interface QuakePangandaranCardProps {
  readonly module: ModuleEnvelope<Quake | null>;
  readonly serverTimeMs?: number;
}

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

/** Pangandaran quake card (F05). Static: never rotates (F10 R-6). */
export function QuakePangandaranCard({ module, serverTimeMs }: QuakePangandaranCardProps) {
  const { data, state, fetched_at } = module;
  const stale = staleLabel(module);

  const head = (aged = false) => (
    <div className={styles.cardHead}>
      <h2 className={styles.cardTitle}>{copy.quakePangandaran.cardTitle}</h2>
      <span className={styles.headMeta}>
        {stale ? <span className={styles.meta}>{stale}</span> : null}
        {aged ? <span className={styles.age}>{copy.quakePangandaran.olderThan24h}</span> : null}
      </span>
    </div>
  );

  if (state === 'loading') {
    return (
      <div className={styles.card}>
        {head()}
        <p className={styles.loading}>{copy.common.loading}</p>
      </div>
    );
  }

  if (state === 'unavailable') {
    return (
      <div className={styles.card}>
        {head()}
        <p className={styles.cardSentence}>{copy.quakePangandaran.unavailable}</p>
      </div>
    );
  }

  // F05 R-6: `data: null` is a successful answer meaning no relevant quake.
  if (data === null) {
    return (
      <div className={styles.card}>
        {head()}
        <p className={styles.cardSentence}>{copy.quakePangandaran.noImpact}</p>
      </div>
    );
  }

  const eventTime = new Date(data.updated_at);
  const now = serverTimeMs ?? (fetched_at ? new Date(fetched_at).getTime() : 0);
  const isOlderThan24h = now > 0 && now - eventTime.getTime() > TWENTY_FOUR_HOURS_MS;

  return (
    <div className={[styles.card, isOlderThan24h ? styles.aged : ''].filter(Boolean).join(' ')}>
      {head(isOlderThan24h)}
      <div className={styles.quakeTop}>
        <span className={styles.big}>M {data.magnitude.toFixed(1)}</span>
        <span className={styles.facts}>
          <span>{copy.quakePangandaran.distance(data.distance_to_village_km)}</span>
          <span>{copy.quakePangandaran.depth(data.depth)}</span>
        </span>
      </div>
      <span className={styles.location}>{data.location}</span>
      <span className={styles.sub}>{formatWibDateTimeId(eventTime)}</span>
      {data.potential ? <span className={styles.potential}>{data.potential}</span> : null}
    </div>
  );
}
