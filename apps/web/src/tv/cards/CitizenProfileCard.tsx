import type { ModuleEnvelope, SidPopulation, SidPopulationPublished } from '@lobby/contract';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';
import { cx, type TopicSlide } from './slide';
import { loadingSlide, sentenceSlide } from './SlideSentence';

/** A masked count (F07 R-5) is shown as "<10" (AC-F07-8). */
function countText(count: number | null): string {
  return count === null ? copy.profile.suppressed : count.toLocaleString('id-ID');
}

/**
 * Citizen profile topic (F07): pyramid, occupations, hamlets. Unpublished or unavailable is one
 * placeholder slide that does not rotate (AC-F07-7). Stale keeps the data with a time label.
 */
export function profileSlides(module: ModuleEnvelope<SidPopulation>): TopicSlide[] {
  const { state, data } = module;
  if (state === 'loading') return [loadingSlide('profile-loading')];
  if (state === 'unavailable' || !data) {
    return [sentenceSlide('profile-none', copy.profile.unavailable)];
  }
  if (!data.published) return [sentenceSlide('profile-none', copy.profile.unregistered)];
  const meta = staleLabel(module);
  return [
    {
      key: 'profile-pyramid',
      title: copy.profile.pyramidTitle,
      meta,
      body: <Pyramid pyramid={data.age_pyramid} />,
    },
    {
      key: 'profile-occupations',
      title: copy.profile.occupationTitle,
      meta,
      body: <Occupations occupations={data.occupations} />,
    },
    {
      key: 'profile-hamlets',
      title: copy.profile.hamletTitle,
      meta,
      body: <Hamlets hamlets={data.hamlets} />,
    },
  ];
}

function Pyramid({ pyramid }: { readonly pyramid: SidPopulationPublished['age_pyramid'] }) {
  const max = Math.max(...pyramid.buckets.flatMap((b) => [b.male ?? 0, b.female ?? 0]), 1);
  const width = (count: number | null) => `${(((count ?? 0) / max) * 100).toFixed(1)}%`;
  return (
    <div
      style={{ display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', gap: 8, height: '100%' }}
    >
      <ul className={styles.legend}>
        <li>
          <span className={cx(styles.swatch, styles.series1)} />
          {copy.population.male}
        </li>
        <li>
          <span className={cx(styles.swatch, styles.series2)} />
          {copy.population.female}
        </li>
      </ul>
      <ul className={styles.pyramid}>
        {pyramid.buckets.map((bucket) => (
          <li key={bucket.label} className={styles.pyramidRow}>
            <span className={styles.countLeft}>{countText(bucket.male)}</span>
            <span className={styles.pyramidLeft} aria-hidden="true">
              <span className={styles.series1} style={{ width: width(bucket.male) }} />
            </span>
            <span className={styles.pyramidAge}>{bucket.label}</span>
            <span className={styles.pyramidRight} aria-hidden="true">
              <span className={styles.series2} style={{ width: width(bucket.female) }} />
            </span>
            <span>{countText(bucket.female)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Occupations({
  occupations,
}: {
  readonly occupations: SidPopulationPublished['occupations'];
}) {
  const max = Math.max(...occupations.top.map((o) => o.count), 1);
  return (
    <div>
      <ul className={styles.rankList}>
        {occupations.top.map((occupation) => (
          <li key={occupation.name} className={styles.rankRow}>
            <span className={styles.rankName}>{occupation.name}</span>
            <span className={styles.rankValue}>{occupation.count.toLocaleString('id-ID')}</span>
            <span className={styles.rankTrack} aria-hidden="true">
              <span
                className={styles.rankBar}
                style={{ width: `${((occupation.count / max) * 100).toFixed(1)}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        {copy.profile.otherSummary(
          countText(occupations.others_count),
          countText(occupations.non_working_count),
          countText(occupations.unfilled_count),
        )}
      </p>
    </div>
  );
}

function Hamlets({ hamlets }: { readonly hamlets: SidPopulationPublished['hamlets'] }) {
  return (
    <ul className={styles.hamlets}>
      {hamlets.items.map((hamlet) => (
        <li key={hamlet.name} className={styles.hamlet}>
          <span>{hamlet.name}</span>
          <b className={styles.num}>{countText(hamlet.count)}</b>
        </li>
      ))}
      {hamlets.unassigned_count !== 0 ? (
        <li className={styles.hamlet}>
          <span>{copy.profile.unassignedHamlet}</span>
          <b className={styles.num}>{countText(hamlets.unassigned_count)}</b>
        </li>
      ) : null}
    </ul>
  );
}
