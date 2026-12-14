import styles from './WeatherSection.module.scss';
import { type forecast } from '../types';

type Props = {
  forecast: forecast;
};

export default function WeatherSection({ forecast }: Props) {
  return (
    <section className={styles.section}>
      <div className={styles.row}>
        Apparent temperature: {forecast?.current?.apparent_temperature}{' '}
        {forecast?.current_units?.apparent_temperature}
      </div>
      <div className={styles.row}>
        temperature_2m: {forecast?.current?.temperature_2m}{' '}
        {forecast?.current_units?.temperature_2m}
      </div>
      <div className={styles.row}>
        wind_speed_10m: {forecast?.current?.wind_speed_10m}{' '}
        {forecast?.current_units?.wind_speed_10m}
      </div>
    </section>
  );
}
