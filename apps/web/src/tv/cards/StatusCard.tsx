import type { Level, StatusDisplay } from '@lobby/contract';
import { formatWibTime } from '@lobby/core';
import styles from '../../design/status.module.css';
import { StatusIcon } from '../../shared/components/StatusIcon';
import { copy } from '../../shared/copy/id';

export interface StatusCardProps {
  readonly display: StatusDisplay;
}

const LEVEL_WORD: Readonly<Record<Level, string>> = {
  GREEN: copy.status.safe,
  YELLOW: copy.status.waspada,
  ORANGE: copy.status.siaga,
  RED: copy.status.awas,
  UNKNOWN: copy.status.dataNotCurrent,
};

const LEVEL_CLASS: Readonly<Record<Level, string | undefined>> = {
  GREEN: styles.good,
  YELLOW: styles.warning,
  ORANGE: styles.serious,
  RED: styles.critical,
  UNKNOWN: styles.unknown,
};

/** F01 R-8 fallback when SIGAP sends no description. Other levels show no fallback text. */
function fallbackReason(level: Level): string {
  if (level === 'GREEN') return copy.status.noActiveAlert;
  if (level === 'UNKNOWN') return copy.status.unknown;
  return '';
}

export function StatusCard({ display }: StatusCardProps) {
  const { level, reason, stale_hold, last_updated_at } = display;
  const message = reason || fallbackReason(level);
  const time = last_updated_at ? formatWibTime(new Date(last_updated_at)) : '';

  let meta = '';
  if (stale_hold && time) meta = copy.status.staleNotice(time);
  else if (time) meta = `Sinkronisasi: ${time} WIB`;

  return (
    <section className={styles.card}>
      <div className={[styles.block, LEVEL_CLASS[level]].filter(Boolean).join(' ')}>
        <StatusIcon level={level} size={40} />
        <span className={styles.word}>{LEVEL_WORD[level]}</span>
      </div>
      <div className={styles.text}>
        <h2 className={styles.label}>{copy.status.cardTitle}</h2>
        {message && <p className={styles.message}>{message}</p>}
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
    </section>
  );
}
