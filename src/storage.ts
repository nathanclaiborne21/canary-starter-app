import { useEffect, useState } from "react";

/**
 * Like useState, but the value is still there the next time the app opens. It
 * lives on this phone only: nothing here is shared with other phones or people.
 */
export function useSaved<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The phone's storage is full or switched off: the app works, and forgets.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
