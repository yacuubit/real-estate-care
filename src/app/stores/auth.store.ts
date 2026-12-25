import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

// Alleen voor de demo. In het echt controleert de server het wachtwoord en de code.
const DEMO_USERNAME = 'alex';
const DEMO_PASSWORD = 'demo1234';
const STORAGE_KEY = 'loggedIn';

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState({
    loggedIn: localStorage.getItem(STORAGE_KEY) === 'true',
    code: '',
  }),
  withMethods((store) => ({
    // Stap 1: gebruikersnaam en wachtwoord
    login(username: string, password: string): boolean {
      if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
        return false;
      }

      const code = Math.floor(100000 + Math.random() * 900000).toString();
      patchState(store, { code });
      return true;
    },

    // Stap 2: de code die normaal op de telefoon binnenkomt
    verifyCode(code: string): boolean {
      if (store.code() === '' || code !== store.code()) {
        return false;
      }

      localStorage.setItem(STORAGE_KEY, 'true');
      patchState(store, { loggedIn: true, code: '' });
      return true;
    },

    logout(): void {
      localStorage.removeItem(STORAGE_KEY);
      patchState(store, { loggedIn: false, code: '' });
    },
  }))
);
