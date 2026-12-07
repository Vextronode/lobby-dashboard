import type { ModuleEnvelope, WeatherDay } from '@lobby/contract';
import styles from '../../design/panels.module.css';
import { WeatherIcon } from '../../shared/components/WeatherIcon';
import { copy } from '../../shared/copy/id';
import { cx, type TopicSlide } from './slide';
import { loadingSlide, sentenceSlide } from './SlideSentence';

const DAY_LABELS = [copy.weather.today, copy.weather.tomorrow, copy.weather.dayAfter] as const;

/**
 * Weather topic (F04): one day per slide (R-5). Stale or unavailable shows one slide without the old
 * forecast (state table, K-A20).
 */
export function weatherSlides({
  state,
  data,
}: ModuleEnvelope<readonly WeatherDay[]>): TopicSlide[] {
  if (state === 'loading') return [loadingSlide('weather-loading')];
  const days = data ?? [];
  if (state !== 'ok' || days.length === 0) {
    return [sentenceSlide('weather-none', copy.weather.staleOrUnavailable)];
  }
  return days.map((day) => ({
    key: `weather-${day.date}`,
    title: DAY_LABELS[day.day_offset],
    body: <WeatherDaySlide day={day} />,
  }));
}

function WeatherDaySlide({ day }: { readonly day: WeatherDay }) {
  return (
    <div className={styles.weather}>
      <WeatherIcon icon={day.icon} size={144} />
      <div className={styles.weatherText}>
        <span className={cx(styles.temp, styles.num)}>
          <small>Maks</small>
          {Math.round(day.temperature_max_c).toString()}°C
        </span>
        <span className={styles.condition}>{day.condition}</span>
        <span className={cx(styles.rain, styles.num)}>
          {copy.weather.rainProb(day.rain_probability_pct)}
        </span>
      </div>
    </div>
  );
}
