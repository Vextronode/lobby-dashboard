import type { LobbyCimart, ModuleEnvelope } from '@lobby/contract';
import styles from '../design/mobile.module.css';
import { copy } from '../shared/copy/id';
import { staleLabel } from '../shared/stale-label';

export interface MobileCiMartProps {
  readonly cimartModule: ModuleEnvelope<LobbyCimart>;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/** CiMart (F09): products in a strip the reader swipes (R-11); phase 0 and unavailable as one card. */
export function MobileCiMart({ cimartModule }: MobileCiMartProps) {
  const { state, data } = cimartModule;
  const stale = staleLabel(cimartModule);

  return (
    <section className={styles.card}>
      <div className={styles.cardIn}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>{copy.cimart.cardTitle}</h2>
          {stale && <span className={styles.meta}>{stale}</span>}
        </div>

        {state === 'loading' ? (
          <p className={styles.text}>{copy.common.loading}</p>
        ) : state === 'unavailable' || !data ? (
          // F09 R-7: the store may already be running, so never "Segera hadir" here.
          <p className={styles.text}>{copy.cimart.unavailable}</p>
        ) : data.phase === 0 ? (
          <>
            <h3 className={styles.phase0Title}>{copy.cimart.phase0Title}</h3>
            <p className={styles.text}>{copy.cimart.phase0Description}</p>
            <p className={styles.phase0Cta}>{copy.cimart.phase0Cta}</p>
          </>
        ) : (
          <ul className={styles.productStrip}>
            {data.featured_products.map((product) => (
              <li key={product.id}>
                <a
                  href={product.url}
                  target="_self"
                  className={styles.productItem}
                  aria-label={`${product.name} - ${formatRupiah(product.price)}`}
                >
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt=""
                      className={styles.productPhoto}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className={styles.productPlaceholder}>{copy.cimart.noPhoto}</div>
                  )}
                  <div className={styles.productInfo}>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <span className={styles.productPrice}>
                      {formatRupiah(product.price)}
                      {product.unit ? ` / ${product.unit}` : ''}
                    </span>
                    <span className={styles.productStore}>{product.store.name}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
