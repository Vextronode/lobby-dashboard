import type { ContentResponse } from '@lobby/contract';
import { useState } from 'react';
import styles from '../design/panels.module.css';
import { useGlobalBeat } from '../shared/hooks/useGlobalBeat';
import { cimartSlides } from './cards/CiMartCard';
import { profileSlides } from './cards/CitizenProfileCard';
import { letterSlides } from './cards/LetterServicesCard';
import { quakeListSlides } from './cards/QuakeListCard';
import { cx, type TopicSlide } from './cards/slide';
import { weatherSlides } from './cards/WeatherCard';

export interface TvCardCarouselProps {
  readonly modules: ContentResponse['modules'];
  readonly serverTimeOffsetMs?: number;
}

type Modules = ContentResponse['modules'];

interface PanelSlide extends TopicSlide {
  readonly topic: number;
}

const TOPICS = [
  { name: 'Layanan Surat Desa', slides: (m: Modules) => letterSlides(m.sid_services) },
  { name: 'Profil Warga Desa', slides: (m: Modules) => profileSlides(m.sid_population) },
  { name: 'Prakiraan Cuaca', slides: (m: Modules) => weatherSlides(m.weather) },
  { name: 'Etalase CiMart', slides: (m: Modules) => cimartSlides(m.cimart) },
  { name: 'Gempa Terkini BMKG', slides: (m: Modules) => quakeListSlides(m.quake_list) },
] as const;

/** Every topic's slides, in topic order: the panel's n for F10 R-2. */
function panelSlides(modules: Modules): PanelSlide[] {
  return TOPICS.flatMap((topic, index) =>
    topic.slides(modules).map((slide) => ({ ...slide, topic: index })),
  );
}

/**
 * The TV topic panel: five topics share one panel and show their slides one after another, one
 * slide per 15-second beat (F10). The TV has no input, so the topic row is a label, not tabs.
 */
export function TvCardCarousel({ modules, serverTimeOffsetMs = 0 }: TvCardCarouselProps) {
  const latest = panelSlides(modules);
  const { slideIndex, activeSlideCount } = useGlobalBeat(latest.length, serverTimeOffsetMs);

  // F10 R-4: data that changes n waits for the beat where the new cycle starts. Until then the
  // panel keeps showing the data it rotated with.
  const [heldModules, setHeldModules] = useState(modules);
  const countApplied = latest.length === activeSlideCount;
  if (countApplied && heldModules !== modules) setHeldModules(modules);

  const slides = countApplied ? latest : panelSlides(heldModules);
  const activeIndex = slides.length > 0 ? slideIndex % slides.length : 0;
  const activeTopic = slides[activeIndex]?.topic ?? 0;

  return (
    <section className={styles.panel} aria-label="Topik">
      <ol className={styles.topics}>
        {TOPICS.map((topic, index) => (
          <li
            key={topic.name}
            className={cx(styles.topic, index === activeTopic && styles.topicOn)}
            aria-current={index === activeTopic ? 'true' : undefined}
          >
            {topic.name}
          </li>
        ))}
      </ol>
      <div className={styles.body}>
        {slides.map((slide, index) => (
          <div
            key={`${slide.topic.toString()}-${slide.key}`}
            className={styles.slide}
            hidden={index !== activeIndex}
          >
            {slide.title || slide.meta ? (
              <div className={styles.slideHead}>
                {slide.title ? <h3 className={styles.slideTitle}>{slide.title}</h3> : <span />}
                {slide.meta ? <span className={styles.meta}>{slide.meta}</span> : null}
              </div>
            ) : (
              <span />
            )}
            <div className={styles.slideBody}>{slide.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
