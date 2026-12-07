import { useState } from 'react';
import { Search, Bot, ArrowRight, ShieldCheck, MessageSquareText, Landmark } from 'lucide-react';
import type { UiLanguage } from '@/lib/languages';
import { getStrings } from '@/lib/strings';
import { Spinner } from '@/components/ui';

function exampleQuestionsFor(language: UiLanguage): string[] {
  if (language === 'ta') {
    return [
      'தேசிய உதவித்தொகை தளத்தில் எப்படி விண்ணப்பிப்பது?',
      'ஆதார் முகவரி திருத்தத்திற்கு என்ன ஆவணங்கள் தேவை?',
      'ஆயுஷ்மான் பாரத் சுகாதாரக் காப்பீட்டுத் தகுதியை எப்படிச் சரிபார்ப்பது?',
      'மந்திரேகா வேலை அட்டைக்கு எப்படி விண்ணப்பிப்பது?',
      'பிஎம் ஆவாஸ் யோஜனாவில் வீடு எப்படி விண்ணப்பிப்பது?',
      'பிஎம்கேவிஒ இலவச திறன் பயிற்சி எங்கே கிடைக்கும்?',
    ];
  }
  if (language === 'hi') {
    return [
      'नेशनल स्कॉलरशिप पोर्टल पर कैसे आवेदन करें?',
      'आधार पता अपडेट के लिए कौन-से दस्तावेज़ चाहिए?',
      'आयुष्मान भारत कवरेज की पात्रता कैसे जांचें?',
      'मनरेगा जॉब कार्ड के लिए कैसे आवेदन करें?',
      'पीएम आवास योजना में घर के लिए कैसे आवेदन करें?',
      'PMKVY मुफ्त स्किल ट्रेनिंग कहां मिलेगी?',
    ];
  }
  return [
    'How do I apply for a scholarship on the National Scholarship Portal?',
    'What documents do I need for Aadhaar address update?',
    'How do I check my eligibility for Ayushman Bharat health coverage?',
    'How do I apply for a job card under MGNREGA?',
    'How do I apply for a house under PM Awas Yojana?',
    'Where can I find free skill training under PMKVY?',
  ];
}

interface HomePageProps {
  language: UiLanguage;
  onSearch: () => void;
  onAsk: (question: string) => void;
}

export function HomePage({ language, onSearch, onAsk }: HomePageProps) {
  const strings = getStrings(language);
  const [question, setQuestion] = useState('');
  const [pending, setPending] = useState(false);

  const handleAsk = async (q: string) => {
    if (!q.trim() || pending) return;
    setPending(true);
    await onAsk(q.trim());
  };

  return (
    <div>
      <section className="rounded-3xl bg-gradient-to-br from-blue-800 via-blue-700 to-teal-600 px-6 py-12 text-white sm:px-10 sm:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">
            <Landmark className="h-4 w-4" aria-hidden="true" />
            {strings.heroBadge}
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl" style={{ lineHeight: 1.2 }}>
            {strings.heroTitle}
          </h1>
          <p className="mt-4 text-lg text-blue-50" style={{ lineHeight: 1.5 }}>
            {strings.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={onSearch}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-semibold text-blue-800 shadow-lg transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-800"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
              {strings.browseServices}
            </button>
            <button
              type="button"
              onClick={() => handleAsk(strings.chatEmptyTitle)}
              disabled={pending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900/40 px-6 py-3.5 text-base font-semibold text-white ring-1 ring-white/40 transition hover:bg-blue-900/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60"
            >
              {pending ? <Spinner className="h-5 w-5" /> : <Bot className="h-5 w-5" aria-hidden="true" />}
              {pending ? strings.openingAssistant : strings.askAssistantBtn}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleAsk(question);
            }}
            className="mx-auto mt-6 flex max-w-xl flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="home-ask" className="sr-only">
              {strings.chatInput}
            </label>
            <input
              id="home-ask"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={2000}
              placeholder={strings.askPlaceholder}
              className="flex-1 rounded-xl border-0 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              disabled={!question.trim() || pending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-amber-950 transition hover:bg-amber-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {strings.ask} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">{strings.tryExample}</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {exampleQuestionsFor(language).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void handleAsk(q)}
              disabled={pending}
              className="group inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800 transition hover:border-blue-400 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-60"
            >
              <Bot className="h-4 w-4 text-blue-700" aria-hidden="true" />
              {q}
              <ArrowRight className="h-3.5 w-3.5 text-blue-500 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
            <Search className="h-5 w-5 text-blue-700" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-semibold text-slate-900">{strings.featureSearchTitle}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{strings.featureSearchBody}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100">
            <Bot className="h-5 w-5 text-teal-700" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-semibold text-slate-900">{strings.featureAskTitle}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{strings.featureAskBody}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100">
            <ShieldCheck className="h-5 w-5 text-amber-700" aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-semibold text-slate-900">{strings.featureHonestTitle}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{strings.featureHonestBody}</p>
        </div>
      </section>

      <section className="mt-12 flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            <MessageSquareText className="h-5 w-5 text-blue-700" aria-hidden="true" />
            {strings.helpImproveTitle}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{strings.helpImproveBody}</p>
        </div>
      </section>
    </div>
  );
}
