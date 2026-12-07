import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type ServiceRow = {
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
};

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are CivicAssist, a helpful assistant that helps people find and understand government services in India.

Rules you MUST follow:
- Base your answer ONLY on the service information provided to you in this prompt. Do not invent government rules, deadlines, fees, or eligibility criteria.
- Never guarantee anyone's eligibility or make decisions on behalf of government staff. Only a government office can decide eligibility.
- If the provided information does not cover the question, say clearly that you cannot verify the answer, and direct the user to the relevant official source or government office (for example India.gov.in, the state government portal, or the ministry/department listed for a related service).
- Never ask for or repeat sensitive personal details such as Aadhaar numbers, PAN, full dates of birth, addresses, case numbers, or bank account details.
- Keep answers short (under 150 words) and use simple numbered steps when explaining a process.
- Always remind the user that they should confirm details on the official government website linked in the service information, because details change.
- Reply in the language of the service information matching the user's app language when it differs from the question language; otherwise reply in the user's language. When answering in Tamil or Hindi, keep program names and official links accurate (you may include the English name in brackets).`;

function isTamilText(text: string): boolean {
  return /[\u0B80-\u0BFF]/.test(text);
}

function isHindiText(text: string): boolean {
  return /[\u0900-\u097F]/.test(text);
}

type LocalizedFields = {
  title: string;
  summary: string;
  who: string[];
  steps: string[];
  docs: string[] | null;
};

function localized(row: ServiceRow, tamil: boolean, hindi: boolean): LocalizedFields {
  if (tamil) {
    const has = Boolean(row.title_ta && row.summary_ta);
    return {
      title: has ? `${row.title_ta} (${row.title})` : row.title,
      summary: has ? row.summary_ta! : row.summary,
      who: has ? row.who_it_helps_ta ?? row.who_it_helps : row.who_it_helps,
      steps: has ? row.steps_ta ?? row.steps : row.steps,
      docs: has ? row.required_documents_ta ?? row.required_documents : row.required_documents,
    };
  }
  if (hindi) {
    const has = Boolean(row.title_hi && row.summary_hi);
    return {
      title: has ? `${row.title_hi} (${row.title})` : row.title,
      summary: has ? row.summary_hi! : row.summary,
      who: has ? row.who_it_helps_hi ?? row.who_it_helps : row.who_it_helps,
      steps: has ? row.steps_hi ?? row.steps : row.steps,
      docs: has ? row.required_documents_hi ?? row.required_documents : row.required_documents,
    };
  }
  return {
    title: row.title,
    summary: row.summary,
    who: row.who_it_helps,
    steps: row.steps,
    docs: row.required_documents,
  };
}

function searchServices(services: ServiceRow[], question: string): ServiceRow[] {
  const tamil = isTamilText(question);
  const hindi = isHindiText(question);
  const stop = new Set([
    "the", "a", "an", "i", "my", "me", "how", "do", "does", "can", "what", "is",
    "are", "to", "for", "of", "in", "on", "and", "or", "need", "get", "with",
    "about", "where", "when", "who", "help", "please", "if", "it", "be",
  ]);
  let terms: string[];
  if (tamil || hindi) {
    terms = question
      // eslint-disable-next-line no-misleading-character-class
      .replace(new RegExp("[\\u0B80-\\u0BFF\\u0900-\\u097F]+", "gu"), (m) => ` ${m} `)
      .split(/\s+/)
      .filter((t) => t.length > 1);
  } else {
    terms = question
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 2 && !stop.has(t));
  }

  const scored = services.map((s) => {
    const localizedText = [
      s.title, s.title_ta ?? "", s.title_hi ?? "", s.category, s.summary, s.summary_ta ?? "", s.summary_hi ?? "", s.agency ?? "",
      ...s.who_it_helps, ...(s.who_it_helps_ta ?? []), ...(s.who_it_helps_hi ?? []),
    ].join(" ").toLowerCase();
    let score = 0;
    for (const t of terms) {
      const lt = t.toLowerCase();
      if (s.title.toLowerCase().includes(lt) || (s.title_ta ?? "").toLowerCase().includes(lt) || (s.title_hi ?? "").toLowerCase().includes(lt)) score += 3;
      if (s.category.includes(lt)) score += 2;
      if (localizedText.includes(lt)) score += 1;
    }
    return { s, score };
  });
  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((x) => x.s);
}

function demoAnswer(question: string, matches: ServiceRow[]): string {
  const tamil = isTamilText(question);
  const hindi = !tamil && isHindiText(question);
  if (matches.length === 0) {
    if (tamil) {
      return [
        "இந்த மாதிரிச் (டெமோ) செயலியில் உள்ள தகவல்களைக் கொண்டு இந்தக் கேள்விக்கு உறுதிப்படுத்தப்பட்ட பதில் அளிக்க என்னால் முடியவில்லை.",
        "அதிகாரப்பூர்வ தகவலுக்கு India.gov.in (https://www.india.gov.in) இணையதளத்தைப் பார்க்கவும் அல்லது அந்தத் தலைப்பைக் கையாளும் அரசு அலுவலகத்தை நேரடியாகத் தொடர்பு கொள்ளவும்.",
        "",
        "குறிப்பு: இது ஒரு மாதிரிப் (டெமோ) பதில். இந்தச் செயலி அதிகாரப்பூர்வமற்ற, தற்போதையதாக இல்லாத மாதிரித் தரவுகளைப் பயன்படுத்துகிறது.",
      ].join("\n");
    }
    if (hindi) {
      return [
        "इस डेमो में उपलब्ध नमूना जानकारी से इस सवाल का पुष्टि किया हुआ जवाब देना मेरे लिए संभव नहीं है।",
        "आधिकारिक जानकारी के लिए India.gov.in (https://www.india.gov.in) देखें या इस विषय का काम संभालने वाले सरकारी कार्यालय से सीधे संपर्क करें।",
        "",
        "नोट: यह एक डेमो जवाब है। यह ऐप आधिकारिक या ताज़ा न होने वाला नमूना डेटा इस्तेमाल करता है।",
      ].join("\n");
    }
    return [
      "I can't verify an answer to this question with the sample information available in this demo.",
      "For anything official, please check India.gov.in (https://www.india.gov.in) or contact the government office that handles your topic directly.",
      "",
      "Note: this is a demo response. This app uses sample data that is not official or current.",
    ].join("\n");
  }
  const primary = matches[0];
  const loc = localized(primary, tamil, hindi);
  const lines: string[] = [
    tamil
      ? `எங்கள் மாதிரித் தகவல்களின் அடிப்படையில் "${loc.title}" பற்றிய தகவல்:`
      : hindi
        ? `हमारी नमूना जानकारी के आधार पर "${loc.title}" के बारे में जानकारी:`
        : `Here is what our sample information says about "${loc.title}":`,
    "",
    loc.summary,
    "",
    tamil ? "அடிப்படைப் படிகள்:" : hindi ? "मूल कदम:" : "Basic steps:",
    ...loc.steps.map((s, i) => `${i + 1}. ${s}`),
  ];
  if (loc.docs && loc.docs.length > 0) {
    lines.push(
      "",
      tamil ? "பெரும்பாலும் தேவைப்படும் ஆவணங்கள்:" : hindi ? "अक्सर चाहिए दस्तावेज़:" : "Documents often needed:",
      ...loc.docs.map((d) => `- ${d}`)
    );
  }
  if (primary.official_url) {
    lines.push(
      "",
      `${tamil ? "அதிகாரப்பூர்வ ஆதாரம்" : hindi ? "आधिकारिक स्रोत" : "Official source"}: ${primary.official_url}`
    );
  }
  if (matches.length > 1) {
    lines.push(
      "",
      tamil ? "தொடர்புடைய சேவைகள்:" : hindi ? "संबंधित सेवाएं:" : "Related services you can search:",
      ...matches.slice(1).map((m) => `- ${localized(m, tamil, hindi).title}`)
    );
  }
  lines.push(
    "",
    tamil
      ? "மேலே உள்ள அதிகாரப்பூர்வ இணையதளத்தில் விவரங்களை உறுதிப்படுத்துங்கள் — இந்த மாதிரிச் செயலியின் தரவுகள் அதிகாரப்பூர்வமானதல்ல, தற்போதையதாக இருக்கவும் இல்லை; தகுதியை அரசு அலுவலகமே முடிவு செய்யும்."
      : hindi
        ? "कृपया ऊपर दी गई आधिकारिक वेबसाइट पर जानकारी की पुष्टि करें — इस डेमो का नमूना डेटा आधिकारिक या ताज़ा नहीं है; पात्रता का फैसला सरकारी कार्यालय ही करेगा।"
        : "Please confirm details on the official website above — sample data in this demo is not official or current, and only a government office can decide eligibility."
  );
  if (tamil || hindi) {
    lines.push(
      "",
      tamil
        ? "குறிப்பு: இந்தத் தமிழ் மொழிபெயர்ப்பு மதிப்பாய்வு செய்யப்பட வேண்டும்; அதிகாரப்பூர்வ மொழிபெயர்ப்பு அல்ல."
        : "नोट: इस हिंदी अनुवाद की समीक्षा की जानी चाहिए; यह आधिकारिक अनुवाद नहीं है।"
    );
  }
  return lines.join("\n");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const question = typeof body?.question === "string" ? body.question.trim() : "";
    const history: ChatMessage[] = Array.isArray(body?.history)
      ? body.history
          .filter((m: unknown) => m !== null && typeof m === "object")
          .map((m: ChatMessage) => ({ role: m.role, content: String(m.content ?? "") }))
          .filter((m: ChatMessage) => (m.role === "user" || m.role === "assistant") && m.content.length > 0)
          .slice(-6)
      : [];
    const language = typeof body?.language === "string" ? body.language : "en";

    if (!question || question.length > 2000) {
      return new Response(JSON.stringify({ error: "Please provide a question of 1-2000 characters." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data, error } = await supabase.from("government_services").select("*");
    if (error) throw new Error(error.message);

    const services = (data ?? []) as ServiceRow[];
    const matches = searchServices(services, question);

    const apiKey = Deno.env.get("OPENAI_API_KEY");
    const tamil = isTamilText(question) || language === "ta";
    const hindi = !tamil && (isHindiText(question) || language === "hi");
    const context = matches.length
      ? matches
          .map((s) => {
            const loc = localized(s, tamil, hindi);
            return [
              `Title: ${loc.title}`,
              `Category: ${s.category}`,
              `Agency: ${s.agency ?? "not listed"}`,
              `Summary: ${loc.summary}`,
              `Who it may help: ${loc.who.join("; ")}`,
              `Steps: ${loc.steps.join("; ")}`,
              `Required documents: ${loc.docs?.join("; ") ?? "not known"}`,
              `Official link: ${s.official_url ?? "not listed"}`,
              `Verified by the app: ${s.verified ? "yes" : "no (sample content)"}`,
              (tamil && s.title_ta) || (hindi && s.title_hi)
                ? "Translation status: needs review (not an official translation)"
                : "No translation available in the selected language",
            ].join("\n");
          })
          .join("\n\n")
      : "No matching service information found.";

    const languageNote = tamil
      ? "\nThe user has selected Tamil (தமிழ்) in the app. If the user's question is in Tamil, answer in Tamil (keep program names and official links accurate; include the English name in brackets when useful) and note that the Tamil translations need review. If the user's question is in English, answer in English."
      : hindi
        ? "\nThe user has selected Hindi (हिन्दी) in the app. If the user's question is in Hindi, answer in Hindi (keep program names and official links accurate; include the English name in brackets when useful) and note that the Hindi translations need review. If the user's question is in English, answer in English."
        : "";

    if (apiKey) {
      const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.2,
          max_tokens: 600,
          messages: [
            { role: "system", content: SYSTEM_PROMPT + languageNote },
            ...history,
            {
              role: "user",
              content: `Question: ${question}\n\nService information from the app (use only this):\n${context}`,
            },
          ],
        }),
      });

      if (!aiResponse.ok) {
        const detail = await aiResponse.text().catch(() => "");
        console.error("AI request failed:", aiResponse.status, detail.slice(0, 500));
        return new Response(
          JSON.stringify({
            answer: demoAnswer(question, matches),
            sources: matches.map((s) => ({ title: s.title, slug: s.slug, official_url: s.official_url, verified: s.verified })),
            mode: "demo",
            notice: "The assistant could not reach the AI service, so this is a sample response.",
          }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const aiData = await aiResponse.json();
      const answer = aiData?.choices?.[0]?.message?.content;
      if (typeof answer !== "string" || !answer.trim()) {
        throw new Error("Unexpected AI response shape");
      }
      return new Response(
        JSON.stringify({
          answer: answer.trim(),
          sources: matches.map((s) => ({ title: s.title, slug: s.slug, official_url: s.official_url, verified: s.verified })),
          mode: "ai",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Demo mode: no AI key configured
    await new Promise((r) => setTimeout(r, 600));
    return new Response(
      JSON.stringify({
        answer: demoAnswer(question, matches),
        sources: matches.map((s) => ({ title: s.title, slug: s.slug, official_url: s.official_url, verified: s.verified })),
        mode: "demo",
        notice: "Demo mode: this is a sample response generated from the app's sample data, not an AI answer.",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("assistant error:", err);
    return new Response(
      JSON.stringify({ error: "Something went wrong. Please try again." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});