import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { submitFeedback, type FeedbackType } from '@/lib/api';
import type { UiLanguage } from '@/lib/languages';
import { getStrings } from '@/lib/strings';
import { Spinner } from './ui';

interface FeedbackFormProps {
  language: UiLanguage;
  defaultType?: FeedbackType;
  relatedQuestion?: string;
  relatedAnswer?: string;
  page?: string;
  compact?: boolean;
}

export function FeedbackForm({
  language,
  defaultType = 'general',
  relatedQuestion,
  relatedAnswer,
  page,
  compact = false,
}: FeedbackFormProps) {
  const strings = getStrings(language);
  const [type, setType] = useState<FeedbackType>(defaultType);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (status === 'sent') {
    return (
      <div role="status" className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{strings.feedbackSuccess}</span>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || status === 'sending') return;
    setStatus('sending');
    setErrorMessage('');
    try {
      await submitFeedback({
        type,
        message: message.trim(),
        related_question: relatedQuestion,
        related_answer: relatedAnswer,
        page,
      });
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : strings.feedbackFailed);
    }
  };

  const placeholder = compact
    ? strings.feedbackCompactPlaceholder
    : type === 'incorrect_answer'
      ? strings.feedbackIncorrectPlaceholder
      : strings.feedbackGeneralPlaceholder;

  const label = compact
    ? strings.reportAnswer
    : type === 'incorrect_answer'
      ? strings.feedbackIncorrectLabel
      : strings.feedbackGeneralLabel;

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-3' : 'space-y-4'}>
      {!compact && (
        <fieldset>
          <legend className="text-sm font-medium text-slate-800">{strings.feedbackKind}</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="feedback-type"
                value="general"
                checked={type === 'general'}
                onChange={() => setType('general')}
                className="h-4 w-4 text-blue-700 focus:ring-blue-600"
              />
              {strings.feedbackGeneral}
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                name="feedback-type"
                value="incorrect_answer"
                checked={type === 'incorrect_answer'}
                onChange={() => setType('incorrect_answer')}
                className="h-4 w-4 text-blue-700 focus:ring-blue-600"
              />
              {strings.feedbackIncorrect}
            </label>
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor={compact ? 'feedback-message-compact' : 'feedback-message'} className="sr-only">
          {label}
        </label>
        <textarea
          id={compact ? 'feedback-message-compact' : 'feedback-message'}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={compact ? 3 : 4}
          maxLength={2000}
          required
          placeholder={placeholder}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending' || !message.trim()}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? (
          <Spinner className="h-4 w-4" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {status === 'sending' ? strings.sending : strings.submitFeedback}
      </button>
      <p className="text-xs text-slate-500">{strings.feedbackNoPersonal}</p>
    </form>
  );
}
