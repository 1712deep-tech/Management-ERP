export type AuthUser = {
  email: string;
  name: string;
};

const AUTH_STORAGE_KEY = 'smarterp-auth-user';

export function getStoredUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const value = window.localStorage.getItem(AUTH_STORAGE_KEY);
  return value ? (JSON.parse(value) as AuthUser) : null;
}

export function setStoredUser(user: AuthUser) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredUser() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}
