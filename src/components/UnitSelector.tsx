import styles from './UnitSelector.module.scss';
import { UNIT_SYSTEM } from '../types';

type UnitSystem = 'metric' | 'imperial';

type Props = {
  value: UnitSystem;
  onChange: (value: UnitSystem) => void;
};

export default function UnitSelector({ value, onChange }: Props) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={(e) => {
        onChange(e.target.value as UnitSystem);
      }}
    >
      {(Object.keys(UNIT_SYSTEM) as UnitSystem[]).map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
