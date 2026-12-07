import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase configuration. Check that VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function askAssistant(
  question: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  language: string
): Promise<AssistantResponse> {
  const response = await fetch(`${supabaseUrl}/functions/v1/assistant`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${supabaseAnonKey}`,
    },
    body: JSON.stringify({ question, history, language }),
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (body && typeof body.error === 'string') message = body.error;
    } catch {
      // keep default message
    }
    throw new Error(message);
  }
  const data = await response.json();
  if (typeof data?.answer !== 'string' || !data.answer.trim()) {
    throw new Error('The assistant returned an unexpected response. Please try again.');
  }
  return data as AssistantResponse;
}

export interface Service {
  slug: string;
  title: string;
  category: string;
  summary: string;
  who_it_helps: string[];
  steps: string[];
  required_documents: string[] | null;
  official_url: string | null;
  agency: string | null;
  verified: boolean;
  title_ta: string | null;
  summary_ta: string | null;
  who_it_helps_ta: string[] | null;
  steps_ta: string[] | null;
  required_documents_ta: string[] | null;
  title_hi: string | null;
  summary_hi: string | null;
  who_it_helps_hi: string[] | null;
  steps_hi: string[] | null;
  required_documents_hi: string[] | null;
}

export interface LocalizedService {
  slug: string;
  title: string;
  category: string;
  summary: string;
  who_it_helps: string[];
  steps: string[];
  required_documents: string[] | null;
  official_url: string | null;
  agency: string | null;
  verified: boolean;
  isTranslated: boolean;
}

export function localizeService(s: Service, lang: 'en' | 'ta' | 'hi'): LocalizedService {
  if (lang === 'ta' && s.title_ta && s.summary_ta) {
    return {
      slug: s.slug,
      title: s.title_ta,
      category: s.category,
      summary: s.summary_ta,
      who_it_helps: s.who_it_helps_ta ?? s.who_it_helps,
      steps: s.steps_ta ?? s.steps,
      required_documents: s.required_documents_ta ?? s.required_documents,
      official_url: s.official_url,
      agency: s.agency,
      verified: s.verified,
      isTranslated: true,
    };
  }
  if (lang === 'hi' && s.title_hi && s.summary_hi) {
    return {
      slug: s.slug,
      title: s.title_hi,
      category: s.category,
      summary: s.summary_hi,
      who_it_helps: s.who_it_helps_hi ?? s.who_it_helps,
      steps: s.steps_hi ?? s.steps,
      required_documents: s.required_documents_hi ?? s.required_documents,
      official_url: s.official_url,
      agency: s.agency,
      verified: s.verified,
      isTranslated: true,
    };
  }
  return {
    slug: s.slug,
    title: s.title,
    category: s.category,
    summary: s.summary,
    who_it_helps: s.who_it_helps,
    steps: s.steps,
    required_documents: s.required_documents,
    official_url: s.official_url,
    agency: s.agency,
    verified: s.verified,
    isTranslated: false,
  };
}

export interface AssistantSource {
  title: string;
  slug: string;
  official_url: string | null;
  verified: boolean;
}

export interface AssistantResponse {
  answer: string;
  sources: AssistantSource[];
  mode: 'ai' | 'demo';
  notice?: string;
}

export type FeedbackType = 'incorrect_answer' | 'general';

export async function submitFeedback(input: {
  type: FeedbackType;
  message: string;
  related_question?: string;
  related_answer?: string;
  page?: string;
}): Promise<void> {
  const { error } = await supabase.from('feedback').insert({
    type: input.type,
    message: input.message,
    related_question: input.related_question ?? null,
    related_answer: input.related_answer ?? null,
    page: input.page ?? null,
  });
  if (error) throw new Error(error.message);
}

export async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase
    .from('government_services')
    .select('*')
    .order('category', { ascending: true })
    .order('title', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Service[];
}
