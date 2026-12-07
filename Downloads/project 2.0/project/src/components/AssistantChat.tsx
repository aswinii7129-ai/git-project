import { useEffect, useRef, useState } from 'react';
import { Bot, ExternalLink, Flag, RotateCcw } from 'lucide-react';
import { askAssistant, type AssistantResponse } from '@/lib/api';
import type { UiLanguage } from '@/lib/languages';
import { getStrings, type Strings } from '@/lib/strings';
import { Spinner, ErrorNotice } from './ui';
import { FeedbackForm } from './FeedbackForm';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  mode?: 'ai' | 'demo';
  sources?: AssistantResponse['sources'];
}

export function suggestedQuestionsFor(language: UiLanguage): string[] {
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

interface AssistantChatProps {
  language: UiLanguage;
  initialQuestion?: string;
  onQuestionConsumed?: () => void;
}

export function AssistantChat({ language, initialQuestion, onQuestionConsumed }: AssistantChatProps) {
  const strings: Strings = getStrings(language);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedbackFor, setFeedbackFor] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const askedInitial = useRef<string | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    setError('');
    setFeedbackFor(null);
    const userMsg: ChatMessage = { role: 'user', content: trimmed };
    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      const response = await askAssistant(trimmed, history.slice(-6), language);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.answer,
          mode: response.mode,
          sources: response.sources,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : strings.genericError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuestion && askedInitial.current !== initialQuestion) {
      askedInitial.current = initialQuestion;
      void ask(initialQuestion);
      onQuestionConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuestion]);

  const reset = () => {
    setMessages([]);
    setError('');
    setFeedbackFor(null);
    setInput('');
  };

  const suggestions = suggestedQuestionsFor(language);

  return (
    <div className="flex h-[600px] flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
            <Bot className="h-5 w-5 text-blue-700" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">{strings.chatName}</p>
            <p className="text-xs text-slate-500">{strings.chatNotice}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {strings.clearChat}
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 && !loading && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
              <Bot className="h-6 w-6 text-blue-700" aria-hidden="true" />
            </span>
            <p className="mt-3 font-medium text-slate-900">{strings.chatEmptyTitle}</p>
            <p className="mt-1 max-w-sm text-sm text-slate-600">{strings.chatEmptyBody}</p>
          </div>
        )}

        {messages.map((msg, i) =>
          msg.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-blue-700 px-4 py-2.5 text-sm text-white sm:max-w-[75%]">
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ) : (
            <div key={i} className="flex justify-start">
              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 sm:max-w-[80%]">
                <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 border-t border-slate-200 pt-2">
                    <p className="text-xs font-medium text-slate-600">{strings.sourcesFromApp}</p>
                    <ul className="mt-1 space-y-1">
                      {msg.sources.map((s) => (
                        <li key={s.slug} className="text-xs">
                          {s.official_url ? (
                            <a
                              href={s.official_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-blue-700 underline underline-offset-2 hover:text-blue-900"
                            >
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              {s.title}
                              <span className="sr-only">(opens in a new tab)</span>
                            </a>
                          ) : (
                            <span className="text-slate-700">{s.title}</span>
                          )}
                          {!s.verified && <span className="ml-1.5 text-amber-700">{strings.sampleTag}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-3 flex items-center gap-3">
                  {feedbackFor === i ? (
                    <div className="w-full">
                      <FeedbackForm
                        defaultType="incorrect_answer"
                        compact
                        relatedQuestion={messages[i - 1]?.content}
                        relatedAnswer={msg.content}
                        page="assistant"
                        language={language}
                      />
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFeedbackFor(i)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                      {strings.reportAnswer}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <Spinner className="h-4 w-4" />
              {strings.lookingThrough}
            </div>
          </div>
        )}

        {error && <ErrorNotice message={error} onRetry={() => setError('')} strings={strings} />}

        <div ref={bottomRef} />
      </div>

      {messages.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-3">
          <p className="text-xs font-medium text-slate-600">{strings.suggestedQuestions}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void ask(q)}
                className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
        className="border-t border-slate-200 p-3"
      >
        <div className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">
            {strings.chatInput}
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={2000}
            placeholder={strings.chatPlaceholder}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? <Spinner className="h-4 w-4" /> : strings.ask}
          </button>
        </div>
        <p className="mt-2 text-xs text-slate-500">{strings.noPersonalChat}</p>
      </form>
    </div>
  );
}