import type { ModuleEnvelope, QuakeList } from '@lobby/contract';
import { formatDayMonthId, formatWibTime, paginate, wibDateString } from '@lobby/core';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';
import { joinMeta, type TopicSlide } from './slide';
import { loadingSlide, sentenceSlide } from './SlideSentence';

type QuakeItem = QuakeList['items'][number];

/** F06 R-6. */
const ROWS_PER_PAGE = 3;

/**
 * West Java & Indonesia quake topic (F06): pages of 3 rows, one page per beat (R-6, AC-F06-3).
 * Stale keeps the list with "per HH.MM"; every row already carries its event time.
 */
export function quakeListSlides(module: ModuleEnvelope<QuakeList>): TopicSlide[] {
  const { state, data } = module;
  if (state === 'loading') return [loadingSlide('quakes-loading')];
  if (state === 'unavailable' || !data) {
    return [sentenceSlide('quakes-none', copy.quakeList.unavailable)];
  }
  const stale = staleLabel(module);
  const pages = paginate(data.items, ROWS_PER_PAGE);
  if (pages.length === 0) return [sentenceSlide('quakes-empty', copy.quakeList.empty, stale)];
  return pages.map((page, index) => ({
    key: `quakes-page-${index.toString()}`,
    title: copy.quakeList.cardTitle,
    meta: joinMeta(
      pages.length > 1 ? copy.quakeList.pageIndicator(index + 1, pages.length) : undefined,
      stale,
    ),
    body: (
      <ul className={styles.quakeRows}>
        {page.map((quake) => (
          <QuakeRow key={`${quake.updated_at}-${quake.magnitude.toString()}`} quake={quake} />
        ))}
      </ul>
    ),
  }));
}

function QuakeRow({ quake }: { readonly quake: QuakeItem }) {
  const time = new Date(quake.updated_at);
  const when = `${formatDayMonthId(wibDateString(time))} ${formatWibTime(time)} WIB`;
  return (
    <li className={styles.quakeRow}>
      <span className={styles.quakeMag}>
        <span className={styles.tag}>
          {quake.tag === 'Jabar' ? copy.quakeList.tagJabar : copy.quakeList.tagIndonesia}
        </span>
        <b>M {quake.magnitude.toFixed(1)}</b>
      </span>
      <span className={styles.quakeWhere}>
        <span className={styles.quakeLocation}>{quake.location}</span>
        <span className={styles.quakeDetail}>
          {[
            copy.quakePangandaran.depth(quake.depth),
            copy.quakePangandaran.distance(quake.distance_to_village_km),
            when,
          ].join(' · ')}
        </span>
      </span>
    </li>
  );
}
