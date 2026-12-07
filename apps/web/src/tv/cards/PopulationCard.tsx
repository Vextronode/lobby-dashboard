import type { ModuleEnvelope, SidPopulation } from '@lobby/contract';
import { formatWibDateId } from '@lobby/core';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';
import { cx, joinMeta } from './slide';

export interface PopulationCardProps {
  readonly module: ModuleEnvelope<SidPopulation>;
}

/**
 * Population card (F07): total, households, male/female split. Static (F10 R-6). Hamlets live on the
 * Profile topic. "Data per" comes from `as_of` (R-12).
 */
export function PopulationCard({ module }: PopulationCardProps) {
  const { state, data } = module;
  const title = <h2 className={styles.cardTitle}>{copy.population.cardTitle}</h2>;

  if (state === 'loading') {
    return (
      <div className={styles.card}>
        <div className={styles.cardHead}>{title}</div>
        <p className={styles.loading}>{copy.common.loading}</p>
      </div>
    );
  }

  if (state === 'unavailable' || !data?.published) {
    return (
      <div className={styles.card}>
        <div className={styles.cardHead}>{title}</div>
        <p className={styles.cardSentence}>
          {data && !data.published ? copy.population.unregistered : copy.population.unavailable}
        </p>
      </div>
    );
  }

  const { population, as_of } = data;
  const meta = joinMeta(
    as_of ? copy.population.asOf(formatWibDateId(new Date(as_of))) : undefined,
    staleLabel(module),
  );
  const total = Math.max(population.total, 1);
  const malePct = Math.round((population.male / total) * 100);
  const femalePct = 100 - malePct;

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        {title}
        {meta ? <span className={styles.meta}>{meta}</span> : null}
      </div>
      <span className={styles.big}>
        <span>{population.total.toLocaleString('id-ID')}</span>
        <small>{copy.population.people}</small>
      </span>
      <span className={styles.sub}>
        {population.households.toLocaleString('id-ID')} {copy.population.households}
      </span>
      <div className={styles.split} aria-hidden="true">
        <span className={styles.series1} style={{ width: `${malePct.toString()}%` }} />
        <span className={styles.series2} style={{ width: `${femalePct.toString()}%` }} />
      </div>
      <ul className={styles.cardLegend}>
        <li>
          <span className={cx(styles.swatch, styles.series1)} />
          {copy.population.male} {population.male.toLocaleString('id-ID')} ({malePct.toString()}%)
        </li>
        <li>
          <span className={cx(styles.swatch, styles.series2)} />
          {copy.population.female} {population.female.toLocaleString('id-ID')} (
          {femalePct.toString()}%)
        </li>
      </ul>
    </div>
  );
}
