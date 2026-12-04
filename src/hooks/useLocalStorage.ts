import { useState, useCallback, useEffect, useRef } from 'react';

const SYNC_EVENT = 'local-storage-sync';

/**
 * State persisted in localStorage.
 *
 * The first render always returns `initialValue` (so server and client markup match);
 * the stored value is applied after mount. Every hook instance using the same key,
 * in this tab or another one, is kept in sync.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  // Latest known value, so functional updates never work from a stale render.
  const valueRef = useRef<T>(initialValue);
  const initialRef = useRef(initialValue);

  useEffect(() => {
    const read = () => {
      try {
        const item = window.localStorage.getItem(key);
        const next = item ? (JSON.parse(item) as T) : initialRef.current;
        valueRef.current = next;
        setStoredValue(next);
      } catch (error) {
        console.log(error);
      }
    };

    read();

    const onSync = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) read();
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) read();
    };

    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener('storage', onStorage);
    };
  }, [key]);

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        // Read the stored value first: another instance may have written since our last render.
        let current = valueRef.current;
        const item = window.localStorage.getItem(key);
        if (item) current = JSON.parse(item) as T;

        const valueToStore = value instanceof Function ? value(current) : value;
        if (Object.is(valueToStore, current)) return;

        valueRef.current = valueToStore;
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        setStoredValue(valueToStore);
        window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }));
      } catch (error) {
        console.log(error);
      }
    },
    [key]
  );

  return [storedValue, setValue];
}
