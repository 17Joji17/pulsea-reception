import { useEffect, useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  validate: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);

      if (storedValue === null) {
        return initialValue;
      }

      const parsedValue: unknown = JSON.parse(storedValue);

      if (!validate(parsedValue)) {
        console.warn(`Invalid localStorage data for key "${key}"`);

        return initialValue;
      }

      return parsedValue;
    } catch (error) {
      console.warn(`Failed to read localStorage key "${key}"`, error);

      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Failed to save localStorage key "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
