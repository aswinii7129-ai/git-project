import { AlertTriangle, ExternalLink, ShieldCheck, ShieldAlert, Languages } from 'lucide-react';
import type { LocalizedService } from '@/lib/api';
import type { Strings } from '@/lib/strings';

export function SampleBadge({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 ${className}`}
    >
      <AlertTriangle className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export function VerifiedBadge({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800 ${className}`}
    >
      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export function VerificationBadge({ verified, strings }: { verified: boolean; strings: Strings }) {
  return verified ? (
    <VerifiedBadge label={strings.verifiedBadge} />
  ) : (
    <SampleBadge label={strings.sampleBadge} />
  );
}

export function TamilTranslationNotice({ isTranslated, strings }: { isTranslated: boolean; strings: Strings }) {
  return (
    <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-900">
      <Languages className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {isTranslated ? strings.tamilNeedsReview : strings.tamilUnavailable}
    </p>
  );
}

export function OfficialSourceLink({ service, strings }: { service: LocalizedService; strings: Strings }) {
  if (!service.official_url) {
    return (
      <p className="text-sm text-slate-600">
        <ShieldAlert className="mr-1 inline h-4 w-4 text-amber-600" aria-hidden="true" />
        {strings.noOfficialLink}
      </p>
    );
  }
  return (
    <a
      href={service.official_url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-900 hover:decoration-blue-500"
    >
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
      {strings.officialSource}
      {service.agency ? ` — ${service.agency}` : ''}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function Spinner({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

export function ErrorNotice({ message, onRetry, strings }: { message: string; onRetry?: () => void; strings: Strings }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <p className="flex items-start gap-2">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {message}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          {strings.tryAgain}
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
      <p className="font-medium text-slate-800">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>
    </div>
  );
}
