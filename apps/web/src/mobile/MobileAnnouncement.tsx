import { formatWibDateTimeId } from '@lobby/core';
import styles from '../design/mobile.module.css';
import { copy } from '../shared/copy/id';

export interface MobileAnnouncementProps {
  readonly announcement?:
    | {
        readonly id: string;
        readonly title: string;
        readonly published_at: string;
      }
    | null
    | undefined;
  /** "per HH.MM" while SID data is stale (F12 R-4). */
  readonly stale?: string | undefined;
}

export function MobileAnnouncement({ announcement, stale }: MobileAnnouncementProps) {
  // F11 R-4: If no active announcement exists, hide cleanly without leaving empty whitespace
  if (!announcement) {
    return null;
  }

  return (
    <section className={styles.card}>
      <div className={styles.cardIn}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>{copy.mobile.announcementTitle}</h2>
          {stale && <span className={styles.meta}>{stale}</span>}
        </div>
        <p className={styles.announcementTitle}>{announcement.title}</p>
        <span className={styles.meta}>
          {formatWibDateTimeId(new Date(announcement.published_at))}
        </span>
      </div>
    </section>
  );
}
