import { MessageSquareText } from 'lucide-react';
import type { UiLanguage } from '@/lib/languages';
import { getStrings } from '@/lib/strings';
import { FeedbackForm } from '@/components/FeedbackForm';

export function FeedbackPage({ language }: { language: UiLanguage }) {
  const strings = getStrings(language);
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900">{strings.feedbackTitle}</h1>
      <p className="mt-2 text-slate-700" style={{ lineHeight: 1.5 }}>
        {strings.feedbackIntro}
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <h2 className="font-semibold text-slate-900">{strings.feedbackFormTitle}</h2>
        </div>
        <div className="mt-4">
          <FeedbackForm language={language} page="feedback-page" />
        </div>
      </div>
    </div>
  );
}
