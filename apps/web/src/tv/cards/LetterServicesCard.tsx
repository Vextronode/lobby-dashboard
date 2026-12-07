import type { ModuleEnvelope, SidServices } from '@lobby/contract';
import { formatDayMonthId, formatMonthId } from '@lobby/core';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';
import { cx, type TopicSlide } from './slide';
import { loadingSlide, sentenceSlide } from './SlideSentence';

type Letters = SidServices['letters'];

/**
 * Letter services topic (F08): slide 1 KPI + 12-week trend; slide 2 top types only when SID sends
 * any (R-7, AC-F08-6). Stale keeps the data with a time label (F12 R-4).
 */
export function letterSlides(module: ModuleEnvelope<SidServices>): TopicSlide[] {
  const { state, data } = module;
  if (state === 'loading') return [loadingSlide('letters-loading')];
  if (state === 'unavailable' || !data) {
    return [sentenceSlide('letters-none', copy.letters.unavailable)];
  }
  const { letters } = data;
  const meta = staleLabel(module);
  const slides: TopicSlide[] = [
    {
      key: 'letters-kpi',
      title: formatMonthId(letters.month),
      meta,
      body: <LettersKpiSlide letters={letters} />,
    },
  ];
  if (letters.top_types.length > 0) {
    slides.push({
      key: 'letters-types',
      title: copy.letters.topTypesTitle,
      meta,
      body: <TopTypes types={letters.top_types} />,
    });
  }
  return slides;
}

function LettersKpiSlide({ letters }: { readonly letters: Letters }) {
  const first = letters.weekly[0];
  const last = letters.weekly[letters.weekly.length - 1];
  return (
    <div className={styles.letters}>
      <dl className={styles.kpis}>
        <div className={styles.kpi}>
          <dt>{copy.letters.kpiSubmitted}</dt>
          <dd>{letters.submitted.toLocaleString('id-ID')}</dd>
        </div>
        <div className={styles.kpi}>
          <dt>{copy.letters.kpiCompleted}</dt>
          <dd>{letters.completed.toLocaleString('id-ID')}</dd>
        </div>
        <div className={styles.kpi}>
          <dt>{copy.letters.kpiInProcess}</dt>
          <dd>{letters.in_process.toLocaleString('id-ID')}</dd>
        </div>
      </dl>
      <figure className={styles.trend}>
        <figcaption className={styles.trendHead}>
          <span>{copy.letters.trendTitle}</span>
          <ul className={styles.legend}>
            <li>
              <span className={cx(styles.swatch, styles.series1)} />
              {copy.letters.legendSubmitted}
            </li>
            <li>
              <span className={cx(styles.swatchLine, styles.series2)} />
              {copy.letters.legendCompleted}
            </li>
          </ul>
        </figcaption>
        <TrendChart weekly={letters.weekly} />
        {first && last ? (
          <div className={styles.axis} aria-hidden="true">
            <span>{formatDayMonthId(first.week_start)}</span>
            <span>{formatDayMonthId(last.week_start)}</span>
          </div>
        ) : null}
      </figure>
    </div>
  );
}

const CHART_W = 420;
const CHART_H = 150;
const BAR_GAP = 2;
const BAR_RADIUS = 4;

/** Rounded top, flat on the baseline. */
function barPath(x: number, top: number, width: number, bottom: number): string {
  const r = Math.min(BAR_RADIUS, bottom - top, width / 2);
  const f = (n: number) => n.toFixed(1);
  return [
    `M${f(x)} ${f(bottom)}`,
    `V${f(top + r)}`,
    `Q${f(x)} ${f(top)} ${f(x + r)} ${f(top)}`,
    `H${f(x + width - r)}`,
    `Q${f(x + width)} ${f(top)} ${f(x + width)} ${f(top + r)}`,
    `V${f(bottom)}Z`,
  ].join('');
}

/** Bars = submitted, line = completed (F08 R-5). One scale for both: they count the same thing. */
function TrendChart({ weekly }: { readonly weekly: Letters['weekly'] }) {
  const max = Math.max(...weekly.map((w) => Math.max(w.submitted, w.completed)), 1);
  const slot = CHART_W / weekly.length;
  const y = (value: number) => CHART_H - (value / max) * (CHART_H - 8);
  const points = weekly
    .map((w, i) => `${(i * slot + slot / 2).toFixed(1)},${y(w.completed).toFixed(1)}`)
    .join(' ');
  const label = weekly
    .map(
      (w) =>
        `${formatDayMonthId(w.week_start)}: ${w.submitted.toString()} diajukan, ${w.completed.toString()} selesai`,
    )
    .join('; ');

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${CHART_W.toString()} ${CHART_H.toString()}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={`${copy.letters.trendTitle}. ${label}`}
    >
      <line x1="0" x2={CHART_W} y1={CHART_H - 0.5} y2={CHART_H - 0.5} stroke="var(--line)" />
      {weekly.map((w, i) =>
        w.submitted > 0 ? (
          <path
            key={w.week_start}
            d={barPath(i * slot + BAR_GAP / 2, y(w.submitted), slot - BAR_GAP, CHART_H)}
            fill="var(--series-1)"
          />
        ) : null,
      )}
      <polyline
        points={points}
        fill="none"
        stroke="var(--series-2)"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function TopTypes({ types }: { readonly types: Letters['top_types'] }) {
  const max = Math.max(...types.map((t) => t.count), 1);
  return (
    <ul className={styles.rankList}>
      {types.map((type) => (
        <li key={type.code} className={styles.rankRow}>
          <span className={styles.rankName}>{type.name}</span>
          <span className={styles.rankValue}>{type.count.toLocaleString('id-ID')}</span>
          <span className={styles.rankTrack} aria-hidden="true">
            <span
              className={styles.rankBar}
              style={{ width: `${((type.count / max) * 100).toFixed(1)}%` }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}
