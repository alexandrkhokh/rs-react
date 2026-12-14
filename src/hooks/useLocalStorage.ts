import { type Dispatch, type SetStateAction, useEffect, useState, useCallback } from 'react';
import StorageHelper from '../controller/StorageHelper.ts';

export default function useLocalStorage<T>(key: string, initValue: T) {
  const read = () => {
    const storedValue = StorageHelper.get<T>(key);
    return storedValue === null ? initValue : storedValue;
  };

  const [state, setState] = useState(() => ({ key, value: read() }));

  let current = state;
  if (state.key !== key) {
    current = { key, value: read() };
    setState(current);
  }

  useEffect(() => {
    StorageHelper.set(current.key, current.value);
  }, [current.key, current.value]);

  const setValue = useCallback<Dispatch<SetStateAction<T>>>((action) => {
    setState((prev) => ({
      key: prev.key,
      value: typeof action === 'function' ? (action as (p: T) => T)(prev.value) : action,
    }));
  }, []);

  return [current.value, setValue] as const;
}
