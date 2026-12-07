import type { Level, StatusDisplay } from '@lobby/contract';
import styles from '../../design/status.module.css';
import { StatusIcon } from '../../shared/components/StatusIcon';
import { copy } from '../../shared/copy/id';
import { LEVEL_WORD, statusMessage, statusMeta } from '../../shared/status-display';

export interface StatusCardProps {
  readonly display: StatusDisplay;
}

const LEVEL_CLASS: Readonly<Record<Level, string | undefined>> = {
  GREEN: styles.good,
  YELLOW: styles.warning,
  ORANGE: styles.serious,
  RED: styles.critical,
  UNKNOWN: styles.unknown,
};

export function StatusCard({ display }: StatusCardProps) {
  const { level } = display;
  const message = statusMessage(display);
  const meta = statusMeta(display);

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
