import styles from './SearchForm.module.scss';
import { useState } from 'react';

type Props = {
  initialCity: string;
  onSearch: (city: string) => void;
};

export default function SearchForm({ initialCity, onSearch }: Props) {
  const [input, setInput] = useState(initialCity);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    onSearch(input.trim());
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Enter City"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}
