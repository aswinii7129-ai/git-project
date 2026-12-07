import { useEffect, useState } from 'react';
import { Landmark, Search, Bot, MessageSquareText, Info } from 'lucide-react';
import { HomePage } from '@/pages/HomePage';
import { FeedbackPage } from '@/pages/FeedbackPage';
import { ServiceSearch } from '@/components/ServiceSearch';
import { AssistantChat, suggestedQuestionsFor } from '@/components/AssistantChat';
import { LanguageSelector } from '@/components/LanguageSelector';
import { getStoredLanguage, storeLanguage, type UiLanguage } from '@/lib/languages';
import { getStrings } from '@/lib/strings';

type Tab = 'home' | 'services' | 'assistant' | 'feedback';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [language, setLanguage] = useState<UiLanguage>(() => getStoredLanguage());
  const strings = getStrings(language);

  useEffect(() => {
    storeLanguage(language);
    document.documentElement.lang = language === 'en' ? 'en' : language;
  }, [language]);

  const askAssistant = (question: string) => {
    setPendingQuestion(question);
    setTab('assistant');
  };

  const consumeQuestion = () => setPendingQuestion(null);

  const NAV_ITEMS: { id: Tab; label: string; icon: typeof Search }[] = [
    { id: 'home', label: strings.navHome, icon: Landmark },
    { id: 'services', label: strings.navServices, icon: Search },
    { id: 'assistant', label: strings.navAssistant, icon: Bot },
    { id: 'feedback', label: strings.navFeedback, icon: MessageSquareText },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {strings.skipToContent}
      </a>

      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 py-4">
            <button
              type="button"
              onClick={() => setTab('home')}
              className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700">
                <Landmark className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="text-left">
                <span className="block text-lg font-bold leading-tight text-slate-900">{strings.siteName}</span>
                <span className="block text-xs text-slate-500">{strings.tagline}</span>
              </span>
            </button>
            <div className="hidden sm:block">
              <LanguageSelector value={language} onChange={setLanguage} />
            </div>
          </div>

          <nav aria-label="Main navigation" className="-mb-px flex gap-1 overflow-x-auto pb-2">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                aria-current={tab === id ? 'page' : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-t-lg border-b-2 px-4 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  tab === id
                    ? 'border-blue-700 text-blue-800'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="border-b border-slate-200 bg-white px-4 py-3 sm:hidden">
        <LanguageSelector value={language} onChange={setLanguage} />
      </div>

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {tab === 'home' && <HomePage language={language} onSearch={() => setTab('services')} onAsk={askAssistant} />}

        {tab === 'services' && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">{strings.servicesTitle}</h1>
              <p className="mt-1.5 max-w-2xl text-slate-700" style={{ lineHeight: 1.5 }}>
                {strings.servicesIntro}
              </p>
            </div>
            <ServiceSearch language={language} onAskAssistant={askAssistant} />
          </div>
        )}

        {tab === 'assistant' && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">{strings.assistantTitle}</h1>
              <p className="mt-1.5 max-w-2xl text-slate-700" style={{ lineHeight: 1.5 }}>
                {strings.assistantIntro}
              </p>
            </div>

            <div className="mb-6 flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>{strings.assistantDisclaimer}</p>
            </div>

            <AssistantChat
              key={language}
              language={language}
              initialQuestion={pendingQuestion ?? undefined}
              onQuestionConsumed={consumeQuestion}
            />

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-slate-900">{strings.moreQuestions}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestedQuestionsFor(language).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setPendingQuestion(q)}
                    className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'feedback' && <FeedbackPage language={language} />}
      </main>

      <footer className="mt-8 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-xs text-slate-500">{strings.footerPrivacy}</p>
        </div>
      </footer>
    </div>
  );
}
