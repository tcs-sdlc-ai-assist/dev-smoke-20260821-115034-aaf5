/** Safely reads and parses a JSON value from browser storage, returning a fallback on errors. */
export function readJson(key, fallback = null, storage = globalThis.localStorage) {
  try {
    const value = storage?.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`Unable to read ${key} from localStorage`, error);
    return fallback;
  }
}
