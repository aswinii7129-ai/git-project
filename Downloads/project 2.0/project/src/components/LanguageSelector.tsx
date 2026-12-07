import { Languages } from 'lucide-react';
import { LANGUAGES, type UiLanguage } from '@/lib/languages';
import { getStrings } from '@/lib/strings';

interface LanguageSelectorProps {
  value: UiLanguage;
  onChange: (code: UiLanguage) => void;
  className?: string;
}

export function LanguageSelector({ value, onChange, className = '' }: LanguageSelectorProps) {
  const strings = getStrings(value);
  return (
    <div className={className}>
      <div role="group" aria-label={strings.language} className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 text-sm font-medium text-slate-800">
          <Languages className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{strings.language}</span>
        </span>
        <div className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => onChange(l.code)}
              aria-pressed={value === l.code}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                value === l.code
                  ? 'bg-blue-700 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {l.native}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
