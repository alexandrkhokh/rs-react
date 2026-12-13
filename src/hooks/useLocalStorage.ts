import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';
import StorageHelper from '../controller/StorageHelper.ts';

export default function useLocalStorage<T>(
  key: string,
  initValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => {
    const storedValue = StorageHelper.get<T>(key);
    return storedValue === null ? initValue : storedValue;
  });

  useEffect(() => {
    StorageHelper.set(key, value);
  }, [key, value]);

  return [value, setValue];
}
