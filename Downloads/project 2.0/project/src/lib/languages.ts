import type { UiLanguage } from './strings';

export const LANGUAGES: { code: UiLanguage; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
];

export type { UiLanguage };

const STORAGE_KEY = 'civicassist-language';

export function getStoredLanguage(): UiLanguage {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'ta' || stored === 'hi') return stored;
  } catch {
    // localStorage unavailable — fall back to English
  }
  return 'en';
}

export function storeLanguage(code: UiLanguage): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // localStorage unavailable — choice won't persist
  }
}

export function languageLabel(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.native ?? code;
}
