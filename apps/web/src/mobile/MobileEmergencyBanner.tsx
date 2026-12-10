import type { Contact, EvacPoint } from '@lobby/contract';
import styles from '../design/mobile.module.css';
import { StatusIcon } from '../shared/components/StatusIcon';
import { copy } from '../shared/copy/id';

export interface MobileEmergencyBannerProps {
  readonly reason: string;
  readonly evacuationPoints: readonly EvacPoint[];
  readonly contacts: readonly Contact[];
}

/** Awas on mobile (F02, AC-F02-6): reason, assembly points, and contacts with direct tel: links. */
export function MobileEmergencyBanner({
  reason,
  evacuationPoints,
  contacts,
}: MobileEmergencyBannerProps) {
  return (
    <section className={styles.card} role="alert" aria-live="assertive">
      <div className={`${styles.emergencyHead ?? ''} ${styles.critical ?? ''}`}>
        <span className={styles.emergencyBadge}>
          <StatusIcon level="RED" size={28} />
          {copy.mobile.emergencyTitle}
        </span>
        <h2 className={styles.emergencyTitle}>{reason || copy.awas.subtitle}</h2>
      </div>

      <div className={styles.cardIn}>
        <h3 className={styles.sectionTitle}>{copy.mobile.evacuationTitle}</h3>
        {evacuationPoints.length > 0 ? (
          <ul className={styles.evacList}>
            {evacuationPoints.map((point) => (
              <li key={point.id} className={styles.evacItem}>
                <div className={styles.evacName}>{point.name}</div>
                {point.address && <div className={styles.evacAddress}>{point.address}</div>}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.text}>{copy.mobile.followVillageStaff}</p>
        )}

        <h3 className={styles.sectionTitle}>{copy.mobile.contactsTitle}</h3>
        <div className={styles.contactGrid}>
          {contacts.map((contact) => (
            <a
              key={contact.id}
              href={`tel:${contact.phone_number}`}
              className={styles.contactButton}
              aria-label={`${copy.mobile.directCall} ${contact.institution}`}
            >
              <span>{contact.institution}</span>
              <span className={styles.contactNumber}>{contact.phone_number}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
