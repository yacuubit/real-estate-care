import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

export interface Settings {
  name: string;
  email: string;
  notifications: boolean;
  sounds: boolean;
}

const STORAGE_KEY = 'settings';

const defaultSettings: Settings = {
  name: 'Alex Jansen',
  email: 'alex@example.com',
  notifications: true,
  sounds: false,
};

function readSettings(): Settings {
  try {
    return { ...defaultSettings, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return defaultSettings;
  }
}

export const SettingsStore = signalStore(
  { providedIn: 'root' },
  withState(readSettings),
  withMethods((store) => ({
    save(settings: Settings): void {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      patchState(store, settings);
    },
  }))
);
