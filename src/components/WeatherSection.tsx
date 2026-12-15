import styles from './WeatherSection.module.scss';
import type { forecast } from '../types';
import type { JSX } from 'react';

type Props = {
  forecast: forecast;
};

export default function WeatherSection({ forecast }: Props): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        Apparent temperature: {forecast?.current?.apparent_temperature}{' '}
        {forecast?.current_units?.apparent_temperature}
      </div>
      <div className={styles.row}>
        Temperature (2 m): {forecast?.current?.temperature_2m}{' '}
        {forecast?.current_units?.temperature_2m}
      </div>
      <div className={styles.row}>
        Wind Speed (10 m): {forecast?.current?.wind_speed_10m}{' '}
        {forecast?.current_units?.wind_speed_10m}
      </div>
    </section>
  );
}
