import type { LobbyCimart, ModuleEnvelope } from '@lobby/contract';
import { useState } from 'react';
import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import { staleLabel } from '../../shared/stale-label';
import type { TopicSlide } from './slide';
import { loadingSlide, sentenceSlide, SlideSentence } from './SlideSentence';

type Product = LobbyCimart['featured_products'][number];

/**
 * CiMart topic (F09). Phase 1: one product per slide plus one call-to-action slide (R-6, AC-F09-5).
 * Phase 0: the three R-5 slides. Unavailable: one R-7 slide, never "Segera hadir" (AC-F09-6).
 * The phase comes from the aggregator (R-4); the contract caps products at 8 (R-2).
 */
export function cimartSlides(module: ModuleEnvelope<LobbyCimart>): TopicSlide[] {
  const { state, data } = module;
  if (state === 'loading') return [loadingSlide('cimart-loading')];
  if (state === 'unavailable' || !data) {
    return [sentenceSlide('cimart-none', copy.cimart.unavailable)];
  }
  const meta = staleLabel(module);
  if (data.phase === 0) {
    return [
      sentenceSlide('cimart-soon', copy.cimart.phase0Title, meta),
      {
        key: 'cimart-what',
        meta,
        body: (
          <SlideSentence text={copy.cimart.phase0WhatTitle} sub={copy.cimart.phase0Description} />
        ),
      },
      sentenceSlide('cimart-register', copy.cimart.phase0Cta, meta),
    ];
  }
  return [
    ...data.featured_products.map((product) => ({
      key: `cimart-${product.id.toString()}`,
      meta,
      body: <ProductSlide product={product} />,
    })),
    {
      key: 'cimart-cta',
      meta,
      body: <SlideSentence text={copy.cimart.phase1CtaTitle} sub={copy.cimart.phase1CtaText} />,
    },
  ];
}

function ProductSlide({ product }: { readonly product: Product }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const category = product.category.name || copy.cimart.defaultCategory;
  return (
    <div className={styles.product}>
      {product.image_url && !photoFailed ? (
        <img
          className={styles.photo}
          src={product.image_url}
          alt=""
          width={236}
          height={236}
          onError={() => {
            setPhotoFailed(true);
          }}
        />
      ) : (
        // F09 R-9: no photo, or a photo that fails, becomes a category tile.
        <div className={styles.tile} aria-hidden="true">
          {category}
        </div>
      )}
      <div className={styles.productText}>
        <span className={styles.category}>{category}</span>
        <p className={styles.productName}>{product.name}</p>
        <span className={styles.price}>
          Rp{product.price.toLocaleString('id-ID')}
          {product.unit ? <small>/ {product.unit}</small> : null}
        </span>
        <span className={styles.store}>{product.store.name}</span>
      </div>
    </div>
  );
}
