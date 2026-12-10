import type { Level, StatusDisplay } from '@lobby/contract';
import styles from '../design/mobile.module.css';
import { StatusIcon } from '../shared/components/StatusIcon';
import { copy } from '../shared/copy/id';
import { LEVEL_WORD, statusMessage, statusMeta } from '../shared/status-display';

export interface MobileStatusCardProps {
  readonly display: StatusDisplay;
}

const LEVEL_CLASS: Readonly<Record<Level, string | undefined>> = {
  GREEN: styles.good,
  YELLOW: styles.warning,
  ORANGE: styles.serious,
  RED: styles.critical,
  UNKNOWN: styles.unknown,
};

/** Status (F01): same word, fallback, and time rules as the TV card. */
export function MobileStatusCard({ display }: MobileStatusCardProps) {
  const { level, notice } = display;
  const message = statusMessage(display);
  const meta = statusMeta(display);

  return (
    <section className={styles.card}>
      <div className={[styles.statusBlock, LEVEL_CLASS[level]].filter(Boolean).join(' ')}>
        <StatusIcon level={level} size={32} />
        <span className={styles.statusWord}>{LEVEL_WORD[level]}</span>
      </div>
      <div className={styles.cardIn}>
        <h2 className={styles.statusLabel}>{copy.status.cardTitle}</h2>
        {message && <p className={styles.statusMessage}>{message}</p>}
        {notice && <p className={styles.statusNotice}>{notice.text}</p>}
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
    </section>
  );
}
