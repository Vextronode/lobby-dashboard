import styles from '../../design/panels.module.css';
import { copy } from '../../shared/copy/id';
import type { TopicSlide } from './slide';

/** Body of a slide that is one sentence: unavailable, placeholder, or a call to action. */
export function SlideSentence({
  text,
  sub,
}: {
  readonly text: string;
  readonly sub?: string | undefined;
}) {
  return (
    <div className={styles.center}>
      <p className={styles.sentence}>{text}</p>
      {sub ? <p className={styles.sentenceSub}>{sub}</p> : null}
    </div>
  );
}

export function sentenceSlide(key: string, text: string, meta?: string): TopicSlide {
  return { key, meta, body: <SlideSentence text={text} /> };
}

export function loadingSlide(key: string): TopicSlide {
  return { key, body: <p className={styles.loading}>{copy.common.loading}</p> };
}
