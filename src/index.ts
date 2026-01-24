import { useCallback, useEffect, useState } from "react";

type Serializer<T> = {
  serialize: (value: T) => string;
  deserialize: (value: string) => T;
};

type Options<T> = {
  serializer?: Serializer<T>;
  sync?: boolean;
};

const defaultSerializer = {
  serialize: JSON.stringify,
  deserialize: JSON.parse,
};

const deserializeValue = <T>(
  value: string | null,
  defaultValue: T | undefined,
  serializer: Serializer<T>,
): T | undefined => {
  if (!value) return defaultValue;

  try {
    return serializer.deserialize(value);
  } catch {
    return defaultValue;
  }
};

/**
 * A React hook for storing and syncing a value in localStorage with optional serialization.
 * Handles default values, cross-tab updates, and safe deserialization.
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue?: T,
  options?: Options<T>,
): [T | undefined, (val: T) => void, () => void] {
  const { serializer = defaultSerializer, sync = true } = options || {};

  // Read from localStorage
  const read = (): T | undefined =>
    deserializeValue<T>(
      window.localStorage.getItem(key),
      defaultValue,
      serializer,
    );

  const [data, setData] = useState<T | undefined>(read);

  // Write to localStorage
  const set = useCallback(
    (value: T) => {
      setData(value);
      window.localStorage.setItem(key, serializer.serialize(value));
    },
    [key, serializer],
  );

  // Remove from localStorage
  const remove = useCallback(() => {
    window.localStorage.removeItem(key);
    setData(defaultValue);
  }, [key, defaultValue]);

  // Cross-tab synchronization
  useEffect(() => {
    if (!sync) return;

    const handleStorage = (e: StorageEvent) => {
      if (e.key === key) {
        const newValue = deserializeValue(e.newValue, defaultValue, serializer);
        setData(newValue);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key, sync, serializer, defaultValue]);

  return [data, set, remove];
}
