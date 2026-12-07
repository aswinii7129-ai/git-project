import { useEffect, useMemo, useState } from 'react';
import { Search, FileText, ListChecks, Users, X, Bot } from 'lucide-react';
import { fetchServices, localizeService, type LocalizedService } from '@/lib/api';
import type { UiLanguage } from '@/lib/languages';
import { getStrings, categoryLabel, categoryIcon } from '@/lib/strings';
import { OfficialSourceLink, Spinner, ErrorNotice, EmptyState } from './ui';

interface ServiceSearchProps {
  language: UiLanguage;
  onAskAssistant: (question: string) => void;
}

export function ServiceSearch({ language, onAskAssistant }: ServiceSearchProps) {
  const [services, setServices] = useState<LocalizedService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const strings = getStrings(language);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const raw = await fetchServices();
      setServices(raw.map((s) => localizeService(s, language)));
    } catch (err) {
      setError(err instanceof Error ? err.message : strings.genericError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const categories = useMemo(
    () => Array.from(new Set(services.map((s) => s.category))).sort(),
    [services]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return services.filter((s) => {
      if (category !== 'all' && s.category !== category) return false;
      if (!q) return true;
      return [s.title, s.summary, s.agency ?? '', ...s.who_it_helps]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [services, query, category]);

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <label htmlFor="service-search" className="sr-only">
            {strings.searchServices}
          </label>
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{strings.clearSearch}</span>
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={strings.filterByTopic}>
          <button
            type="button"
            onClick={() => setCategory('all')}
            aria-pressed={category === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              category === 'all'
                ? 'bg-blue-700 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {strings.allTopics}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                category === c
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span aria-hidden="true">{categoryIcon(c)}</span> {categoryLabel(c, language)}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="mt-6 flex items-center justify-center gap-2 py-12 text-slate-600" role="status">
          <Spinner />
          {strings.loadingServices}
        </div>
      )}

      {!loading && error && (
        <div className="mt-6">
          <ErrorNotice message={error} onRetry={load} strings={strings} />
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="mt-6">
          <EmptyState title={strings.noServicesTitle} description={strings.noServicesBody} />
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => onAskAssistant(query ? query : strings.featureAskTitle)}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Bot className="h-4 w-4" aria-hidden="true" />
              {strings.askAssistantBtn}
            </button>
          </div>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map((s) => {
            const open = openSlug === s.slug;
            return (
              <li key={s.slug}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-blue-700">
                        {categoryLabel(s.category, language)}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold leading-snug text-slate-900">{s.title}</h3>
                    </div>
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">{s.summary}</p>

                  <button
                    type="button"
                    onClick={() => setOpenSlug(open ? null : s.slug)}
                    aria-expanded={open}
                    aria-controls={`details-${s.slug}`}
                    className="mt-3 self-start rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {open ? strings.hideDetails : strings.viewDetails}
                  </button>

                  {open && (
                    <div id={`details-${s.slug}`} className="mt-4 space-y-4 border-t border-slate-200 pt-4 text-sm">
                      <div>
                        <p className="flex items-center gap-1.5 font-medium text-slate-900">
                          <Users className="h-4 w-4 text-blue-700" aria-hidden="true" />
                          {strings.whoItHelps}
                        </p>
                        <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-slate-700">
                          {s.who_it_helps.map((w, i) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="flex items-center gap-1.5 font-medium text-slate-900">
                          <ListChecks className="h-4 w-4 text-blue-700" aria-hidden="true" />
                          {strings.basicSteps}
                        </p>
                        <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-slate-700">
                          {s.steps.map((st, i) => (
                            <li key={i}>{st}</li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <p className="flex items-center gap-1.5 font-medium text-slate-900">
                          <FileText className="h-4 w-4 text-blue-700" aria-hidden="true" />
                          {strings.docsNeeded}
                        </p>
                        {s.required_documents && s.required_documents.length > 0 ? (
                          <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-slate-700">
                            {s.required_documents.map((d, i) => (
                              <li key={i}>{d}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="mt-1 text-slate-600">{strings.docsUnknown}</p>
                        )}
                      </div>
                      <OfficialSourceLink service={s} strings={strings} />
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}