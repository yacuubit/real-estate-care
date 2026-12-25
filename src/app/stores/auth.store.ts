import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

// Alleen voor de demo. In het echt controleert de server het wachtwoord en de code.
const DEMO_USERNAME = 'alex';
const DEMO_PASSWORD = 'demo1234';
const MAX_ATTEMPTS = 3;
const STORAGE_KEY = 'loggedIn';

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState({
    loggedIn: localStorage.getItem(STORAGE_KEY) === 'true',
    code: '',
    attempts: 0,
  }),
  withMethods((store) => ({
    // Stap 1: gebruikersnaam en wachtwoord
    login(username: string, password: string): boolean {
      if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
        return false;
      }

      // Een veilige willekeurige code; Math.random() is te voorspellen
      const [random] = crypto.getRandomValues(new Uint32Array(1));
      const code = String(random % 1000000).padStart(6, '0');
      patchState(store, { code, attempts: 0 });
      return true;
    },

    // Stap 2: de code die normaal op de telefoon binnenkomt
    verifyCode(code: string): boolean {
      if (store.code() === '') {
        return false;
      }

      if (code !== store.code()) {
        const attempts = store.attempts() + 1;
        // Na drie foute pogingen vervalt de code
        patchState(store, attempts >= MAX_ATTEMPTS ? { code: '', attempts: 0 } : { attempts });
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
