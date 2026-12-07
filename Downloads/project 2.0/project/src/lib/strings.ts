export type UiLanguage = 'en' | 'ta' | 'hi';

const en = {
  siteName: 'CivicAssist',
  tagline: 'Find government services, explained simply',
  skipToContent: 'Skip to main content',
  navHome: 'Home',
  navServices: 'Find services',
  navAssistant: 'AI assistant',
  navFeedback: 'Feedback',
  language: 'Language',
  languageNotice:
    'Tamil interface translation needs review and may be incomplete. Official sources and sample data are in English.',
  // Home
  heroBadge: 'Find public services with confidence',
  heroTitle: 'Government services, explained in plain language',
  heroSubtitle:
    'CivicAssist helps you discover what public programs may help you, what steps to take, and which documents to prepare — with links to official government sources.',
  browseServices: 'Browse services',
  askAssistantBtn: 'Ask the AI assistant',
  openingAssistant: 'Opening assistant…',
  askPlaceholder: 'Or type a question, e.g. "how do I replace a lost ID?"',
  ask: 'Ask',
  tryExample: 'Try an example question',
  featureSearchTitle: 'Search by topic',
  featureSearchBody:
    'Browse services for education, healthcare, housing, jobs, and documents. Each entry lists who it may help, the basic steps, and documents to prepare.',
  featureAskTitle: 'Ask in plain language',
  featureAskBody:
    "The assistant answers using the service information in the app. If it can't verify an answer, it says so and points you to an official source instead of guessing.",
  featureHonestTitle: 'Honest about limits',
  featureHonestBody:
    'Sample information is clearly labeled. The assistant never guarantees eligibility and never makes decisions for government staff — only an office can decide your case.',
  helpImproveTitle: 'Help us improve',
  helpImproveBody:
    'Found an answer that seems wrong, or have a suggestion? Use the feedback link at the top of any page — every report is reviewed.',
  // Services
  servicesTitle: 'Find government services',
  servicesIntro:
    'Browse by topic or search for a service. Each entry shows who it may help, basic steps, documents often needed, and a link to the official source.',
  searchPlaceholder: 'Search services — for example "renew ID" or "rental help"…',
  searchServices: 'Search government services',
  clearSearch: 'Clear search',
  filterByTopic: 'Filter by topic',
  allTopics: 'All topics',
  sampleDataWarning:
    'All services below use sample data for the demo. Details may be outdated — always confirm on the official government website.',
  loadingServices: 'Loading services…',
  noServicesTitle: 'No services match your search',
  noServicesBody:
    'Try a different word or topic, or ask the AI assistant — it can search the sample information for you.',
  viewDetails: 'View steps & documents',
  hideDetails: 'Hide details',
  whoItHelps: 'Who it may help',
  basicSteps: 'Basic steps',
  docsNeeded: 'Documents often needed',
  docsUnknown: 'Not known — check the official source or ask the agency.',
  noOfficialLink: 'No official link recorded — confirm with the agency directly.',
  officialSource: 'Official source',
  sampleBadge: 'Sample info — not verified',
  verifiedBadge: 'Verified',
  tamilNeedsReview: 'Tamil translation needs review',
  tamilUnavailable: 'Tamil translation not yet available — showing English.',
  // Assistant
  assistantTitle: 'AI assistant',
  assistantIntro:
    "Ask questions in plain language. The assistant answers using the service information in this app, and tells you when it can't verify something instead of guessing.",
  assistantDisclaimer:
    'This assistant provides general information only — not legal, financial, or official advice. It cannot guarantee eligibility or make decisions for a government agency. Don\'t share personal details like Aadhaar, PAN, or case numbers in chat.',
  chatName: 'CivicAssist chat',
  chatNotice:
    'Answers come from sample data — always confirm with official sources',
  clearChat: 'Clear chat',
  chatEmptyTitle: 'Ask a question about government services',
  chatEmptyBody:
    'Try one of the suggestions below, or type your own question. I answer in plain language using the sample information in this app.',
  suggestedQuestions: 'Suggested questions:',
  moreQuestions: 'More questions to explore',
  chatInput: 'Your question for the assistant',
  chatPlaceholder: 'Type your question…',
  lookingThrough: 'Looking through the service information…',
  sourcesFromApp: 'Sources from this app:',
  sampleTag: '(sample)',
  demoNotice:
    "Demo mode — sample response generated from this app's sample data, not an AI answer.",
  reportAnswer: 'Report a problem with this answer',
  noPersonalChat:
    "Do not share personal details like Aadhaar or PAN numbers here. The assistant cannot decide eligibility — only a government office can.",
  // Feedback
  feedbackTitle: 'Send feedback',
  feedbackIntro:
    'Report an incorrect answer from the assistant, tell us about an out-of-date service entry, or share a suggestion. Your feedback helps keep CivicAssist accurate and useful.',
  feedbackFormTitle: 'Feedback form',
  feedbackKind: 'What kind of feedback?',
  feedbackGeneral: 'General feedback',
  feedbackIncorrect: 'Report an incorrect answer',
  feedbackGeneralPlaceholder: 'Share your suggestion, question, or issue…',
  feedbackIncorrectPlaceholder:
    'Describe what was incorrect and, if you can, where you found better information…',
  feedbackCompactPlaceholder: 'Tell us what was wrong or unhelpful about this answer…',
  feedbackGeneralLabel: 'Your feedback',
  feedbackIncorrectLabel: 'Describe what was incorrect',
  sending: 'Sending…',
  submitFeedback: 'Submit feedback',
  feedbackSuccess:
    'Thank you — your feedback was submitted. It helps us improve CivicAssist.',
  feedbackNoPersonal:
    'Please do not include personal details such as Aadhaar, PAN, addresses, or case numbers.',
  feedbackFailed: 'Something went wrong. Please try again.',
  // Footer
  footerDisclaimer:
    'CivicAssist is a demo built with sample government service data. Nothing here is official, verified, or current. Always confirm details directly with the official government website or office for your area.',
  footerPrivacy:
    'CivicAssist — a civic-service demo. Minimum data only: we never ask for personal details in chat, and feedback messages are the only information stored.',
  tryAgain: 'Try again',
  // Errors / generic
  genericError: 'Something went wrong. Please try again.',
  // Categories
  catEducation: 'Education',
  catHealthcare: 'Healthcare',
  catHousing: 'Housing',
  catJobs: 'Jobs & Employment',
  catDocuments: 'Documents & IDs',
};

const ta: typeof en = {
  siteName: 'CivicAssist',
  tagline: 'அரசு சேவைகளை எளிதாகக் கண்டறியுங்கள்',
  skipToContent: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
  navHome: 'முகப்பு',
  navServices: 'சேவைகளைத் தேடு',
  navAssistant: 'AI உதவியாளர்',
  navFeedback: 'கருத்துத் தெரிவிப்பு',
  language: 'மொழி',
  languageNotice:
    'தமிழ் மொழிபெயர்ப்பு மதிப்பாய்வு செய்யப்பட வேண்டும்; முழுமையாக இல்லாதிருக்கலாம். அதிகாரப்பூர்வ இணைப்புகள் மற்றும் மாதிரித் தரவுகள் ஆங்கிலத்தில் உள்ளன.',
  heroBadge: 'நம்பிக்கையுடன் அரசு சேவைகளைக் கண்டறியுங்கள்',
  heroTitle: 'அரசு சேவைகள் — எளிய மொழியில் விளக்கம்',
  heroSubtitle:
    'எந்த அரசுத் திட்டங்கள் உங்களுக்கு உதவும், என்ன படிகளை எடுக்க வேண்டும், என்ன ஆவணங்கள் தயார் செய்ய வேண்டும் என்பதை CivicAssist உதவியாளர் கண்டறிய உதவுகிறது — அதிகாரப்பூர்வ அரசு இணைப்புகளுடன்.',
  browseServices: 'சேவைகளைப் பார்க்கவும்',
  askAssistantBtn: 'AI உதவியாளரிடம் கேளுங்கள்',
  openingAssistant: 'உதவியாளர் திறக்கிறது…',
  askPlaceholder: 'அல்லது கேள்வியை எழுதுங்கள், எ.கா. "இழந்த அடையாள அட்டையை எப்படி மாற்றுவது?"',
  ask: 'கேளுங்கள்',
  tryExample: 'மாதிரிக் கேள்வியை முயற்சிக்கவும்',
  featureSearchTitle: 'தலைப்பு வாரியாகத் தேடுங்கள்',
  featureSearchBody:
    'கல்வி, சுகாதாரம், வீடு, வேலைவாய்ப்பு, ஆவணங்கள் என சேவைகளைப் பாருங்கள். ஒவ்வொரு பதிவிலும் யாருக்கு உதவும், அடிப்படைப் படிகள், தயார் செய்ய வேண்டிய ஆவணங்கள் கொடுக்கப்பட்டுள்ளன.',
  featureAskTitle: 'எளிய மொழியில் கேளுங்கள்',
  featureAskBody:
    'உதவியாளர் இந்த செயலியில் உள்ள சேவைத் தகவல்களின் அடிப்படையில் பதில் அளிக்கிறது. உறுதிப்படுத்த முடியாவிட்டால், யூகிக்காமல் அதிகாரப்பூர்வ ஆதாரத்தைக் காட்டும்.',
  featureHonestTitle: 'வரம்புகளைப் பற்றி நேர்மையாக',
  featureHonestBody:
    'மாதிரித் தகவல்கள் தெளிவாகக் குறிக்கப்பட்டுள்ளன. உதவியாளர் ஒருபோதும் தகுதியை உறுதி செய்யாது, அரசு ஊழியர்களுக்காக முடிவு எடுக்காது — உங்கள் வழக்கை அலுவலகமே முடிவு செய்யும்.',
  helpImproveTitle: 'மேம்படுத்த எங்களுக்கு உதவுங்கள்',
  helpImproveBody:
    'ஏதேனும் பதில் தவறாகத் தோன்றுகிறதா? அல்லது பரிந்துரை வேண்டுமா? எந்தப் பக்கத்தின் மேலும் உள்ள கருத்துத் தெரிவிப்பு இணைப்பைப் பயன்படுத்துங்கள் — ஒவ்வொரு புகாரும் மதிப்பாய்வு செய்யப்படும்.',
  servicesTitle: 'அரசு சேவைகளைத் தேடுங்கள்',
  servicesIntro:
    'தலைப்பு வாரியாக உலாவவும் அல்லது சேவையைத் தேடவும். ஒவ்வொரு பதிவிலும் யாருக்கு உதவும், அடிப்படைப் படிகள், தேவைப்படும் ஆவணங்கள், அதிகாரப்பூர்வ ஆதார இணைப்பு ஆகியவை உள்ளன.',
  searchPlaceholder: 'சேவைகளைத் தேடுங்கள் — எ.கா. "அட்டை புதுப்பித்தல்" அல்லது "வாடகை உதவி"…',
  searchServices: 'அரசு சேவைகளைத் தேடுங்கள்',
  clearSearch: 'தேடலை அழிக்கவும்',
  filterByTopic: 'தலைப்பு வாரியாக வடிகட்டவும்',
  allTopics: 'அனைத்துத் தலைப்புகள்',
  sampleDataWarning:
    'கீழே உள்ள அனைத்து சேவைகளும் இந்த மாதிரித் (டெமோ) செயலிக்கான மாதிரித் தரவுகளைப் பயன்படுத்துகின்றன. விவரங்கள் காலாவதியாக இருக்கலாம் — எப்போதும் அதிகாரப்பூர்வ அரசு இணையதளத்தில் உறுதிப்படுத்துங்கள்.',
  loadingServices: 'சேவைகள் ஏற்றப்படுகின்றன…',
  noServicesTitle: 'உங்கள் தேடலுக்குப் பொருந்தும் சேவைகள் இல்லை',
  noServicesBody:
    'வேறு சொல் அல்லது தலைப்பில் முயற்சிக்கவும், அல்லது AI உதவியாளரிடம் கேளுங்கள் — அது மாதிரித் தகவல்களைத் தேடித் தரும்.',
  viewDetails: 'படிகள் மற்றும் ஆவணங்களைப் பார்க்கவும்',
  hideDetails: 'விவரங்களை மறைக்கவும்',
  whoItHelps: 'யாருக்கு உதவும்',
  basicSteps: 'அடிப்படைப் படிகள்',
  docsNeeded: 'பெரும்பாலும் தேவைப்படும் ஆவணங்கள்',
  docsUnknown: 'தெரியவில்லை — அதிகாரப்பூர்வ ஆதாரத்தைச் சரிபார்க்கவும் அல்லது அலுவலகத்தைத் தொடர்பு கொள்ளவும்.',
  noOfficialLink: 'அதிகாரப்பூர்வ இணைப்பு பதிவு செய்யப்படவில்லை — அலுவலகத்திடம் நேரடியாக உறுதிப்படுத்துங்கள்.',
  officialSource: 'அதிகாரப்பூர்வ ஆதாரம்',
  sampleBadge: 'மாதிரித் தகவல் — சரிபார்க்கப்படவில்லை',
  verifiedBadge: 'சரிபார்க்கப்பட்டது',
  tamilNeedsReview: 'தமிழ் மொழிபெயர்ப்பு மதிப்பாய்வு தேவை',
  tamilUnavailable: 'தமிழ் மொழிபெயர்ப்பு இன்னும் கிடைக்கவில்லை — ஆங்கிலத்தில் காட்டப்படுகிறது.',
  assistantTitle: 'AI உதவியாளர்',
  assistantIntro:
    'எளிய மொழியில் கேள்விகள் கேளுங்கள். உதவியாளர் இந்தச் செயலியில் உள்ள சேவைத் தகவல்களைப் பயன்படுத்திப் பதில் அளிக்கிறது; உறுதிப்படுத்த முடியாவிட்டால் யூகிக்காமல் சொல்லும்.',
  assistantDisclaimer:
    'இந்த உதவியாளர் பொதுத் தகவல் மட்டுமே வழங்குகிறது — சட்ட, நிதி அல்லது அதிகாரப்பூர்வ ஆலோசனை அல்ல. அது தகுதியை உறுதி செய்யாது, அரசு அமைப்புகளுக்காக முடிவு எடுக்காது. ஆதார் எண், பான் அல்லது வழக்கு எண் போன்ற தனிப்பட்ட விவரங்களை அரட்டையில் பகிர வேண்டாம்.',
  chatName: 'CivicAssist அரட்டை',
  chatNotice: 'பதில்கள் மாதிரித் தரவுகளிலிருந்து வருகின்றன — அதிகாரப்பூர்வ ஆதாரங்களில் உறுதிப்படுத்துங்கள்',
  clearChat: 'அரட்டையை அழிக்கவும்',
  chatEmptyTitle: 'அரசு சேவைகள் பற்றிக் கேளுங்கள்',
  chatEmptyBody:
    'கீழே உள்ள பரிந்துரைகளில் ஒன்றை முயற்சிக்கவும் அல்லது உங்கள் சொந்தக் கேள்வியை எழுதுங்கள். இந்தச் செயலியில் உள்ள மாதிரித் தகவல்களின் அடிப்படையில் எளிய மொழியில் பதில் அளிக்கிறேன்.',
  suggestedQuestions: 'பரிந்துரைக்கும் கேள்விகள்:',
  moreQuestions: 'மேலும் ஆராயக்கூடிய கேள்விகள்',
  chatInput: 'உதவியாளரிடம் கேள்வி',
  chatPlaceholder: 'உங்கள் கேள்வியை எழுதுங்கள்…',
  lookingThrough: 'சேவைத் தகவல்களைப் பார்க்கிறேன்…',
  sourcesFromApp: 'இந்தச் செயலியின் ஆதாரங்கள்:',
  sampleTag: '(மாதிரி)',
  demoNotice: 'டெமோ முறை — இது AI பதில் அல்ல; இந்தச் செயலியின் மாதிரித் தரவுகளிலிருந்து உருவாக்கப்பட்ட மாதிரிப் பதில்.',
  reportAnswer: 'இந்தப் பதிலில் பிரச்சினை இருப்பதாகத் தெரிவிக்கவும்',
  noPersonalChat:
    'ஆதார் எண் அல்லது பான் போன்ற தனிப்பட்ட விவரங்களை இங்கே பகிர வேண்டாம். உதவியாளரால் தகுதியை முடிவு செய்ய முடியாது — அது அரசு அலுவலகமே.',
  feedbackTitle: 'கருத்துத் தெரிவிக்கவும்',
  feedbackIntro:
    'உதவியாளரின் தவறான பதிலைத் தெரிவிக்கவும், காலாவதியான சேவை விவரத்தைச் சொல்லவும், அல்லது பரிந்துரையைப் பகிரவும். உங்கள் கருத்து CivicAssist-ஐ துல்லியமாகவும் பயனுள்ளதாகவும் வைக்க உதவுகிறது.',
  feedbackFormTitle: 'கருத்துத் தெரிவிப்பு படிவம்',
  feedbackKind: 'எந்த வகையான கருத்து?',
  feedbackGeneral: 'பொதுவான கருத்து',
  feedbackIncorrect: 'தவறான பதிலைத் தெரிவிக்கவும்',
  feedbackGeneralPlaceholder: 'உங்கள் பரிந்துரை, கேள்வி அல்லது பிரச்சினையைப் பகிருங்கள்…',
  feedbackIncorrectPlaceholder:
    'என்ன தவறாக இருந்தது, சாத்தியமெனில் சிறந்த தகவல் எங்கு கிடைத்தது என்று விவரிக்கவும்…',
  feedbackCompactPlaceholder: 'இந்தப் பதிலில் என்ன தவறு அல்லது பயனற்றது என்று சொல்லுங்கள்…',
  feedbackGeneralLabel: 'உங்கள் கருத்து',
  feedbackIncorrectLabel: 'என்ன தவறாக இருந்தது என்று விவரிக்கவும்',
  sending: 'அனுப்பப்படுகிறது…',
  submitFeedback: 'கருத்தை அனுப்பவும்',
  feedbackSuccess:
    'நன்றி — உங்கள் கருத்து சமர்ப்பிக்கப்பட்டது. இது CivicAssist-ஐ மேம்படுத்த உதவுகிறது.',
  feedbackNoPersonal:
    'சமூக பாதுகாப்பு எண், முகவரி அல்லது வழக்கு எண் போன்ற தனிப்பட்ட விவரங்களைச் சேர்க்க வேண்டாம்.',
  feedbackFailed: 'ஏதோ தவறு ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
  footerDisclaimer:
    'CivicAssist என்பது மாதிரி அரசு சேவைத் தரவுகளுடன் கட்டமைக்கப்பட்ட மாதிரிச் (டெமோ) செயலி. இங்குள்ள எதுவும் அதிகாரப்பூர்வமானதோ, சரிபார்க்கப்பட்டதோ, தற்போதையதோ அல்ல. விவரங்களை எப்போதும் உங்கள் பகுதியின் அதிகாரப்பூர்வ அரசு இணையதளம் அல்லது அலுவலகத்தில் நேரடியாக உறுதிப்படுத்துங்கள்.',
  footerPrivacy:
    'CivicAssist — ஒரு குடிமை சேவை மாதிரிச் செயலி. குறைந்த தரவு மட்டுமே: அரட்டையில் தனிப்பட்ட விவரங்களைக் கேட்பதில்லை, சேமிக்கப்படுவது கருத்துச் செய்திகள் மட்டுமே.',
  tryAgain: 'மீண்டும் முயற்சிக்கவும்',
  genericError: 'ஏதோ தவறு ஏற்பட்டது. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.',
  catEducation: 'கல்வி',
  catHealthcare: 'சுகாதாரம்',
  catHousing: 'வீடு',
  catJobs: 'வேலைவாய்ப்பு',
  catDocuments: 'ஆவணங்கள்',
};

const hi: typeof en = {
  siteName: 'CivicAssist',
  tagline: 'सरकारी सेवाएं, आसान भाषा में',
  skipToContent: 'मुख्य सामग्री पर जाएं',
  navHome: 'मुखपृष्ठ',
  navServices: 'सेवाएं खोजें',
  navAssistant: 'AI सहायक',
  navFeedback: 'प्रतिक्रिया',
  language: 'भाषा',
  languageNotice:
    'हिंदी अनुवाद की समीक्षा की जानी है और यह अधूरा हो सकता है। आधिकारिक लिंक और नमूना डेटा अंग्रेजी में हैं।',
  heroBadge: 'भरोसे के साथ सरकारी सेवाएं खोजें',
  heroTitle: 'सरकारी सेवाएं — आसान भाषा में समझें',
  heroSubtitle:
    'CivicAssist आपको यह जानने में मदद करता है कि कौन-से सरकारी कार्यक्रम आपकी मदद कर सकते हैं, कौन-से कदम उठाने हैं, और कौन-से दस्तावेज़ तैयार रखने हैं — आधिकारिक सरकारी लिंक के साथ।',
  browseServices: 'सेवाएं देखें',
  askAssistantBtn: 'AI सहायक से पूछें',
  openingAssistant: 'सहायक खुल रहा है…',
  askPlaceholder: 'या कोई सवाल लिखें, जैसे "खोया पहचान पत्र कैसे बनवाएं?"',
  ask: 'पूछें',
  tryExample: 'उदाहरण सवाल आज़माएं',
  featureSearchTitle: 'विषय के अनुसार खोजें',
  featureSearchBody:
    'शिक्षा, स्वास्थ्य, आवास, रोजगार और दस्तावेज़ों की सेवाएं देखें। हर प्रविष्टि में किसकी मदद होती है, मूल कदम, और तैयार रखने योग्य दस्तावेज़ दिए गए हैं।',
  featureAskTitle: 'आसान भाषा में पूछें',
  featureAskBody:
    'सहायक ऐप में मौजूद सेवा जानकारी के आधार पर जवाब देता है। अगर पुष्टि नहीं कर सकता, तो अंदाज़ा लगाने की बजाय आधिकारिक स्रोत बताता है।',
  featureHonestTitle: 'सीमाओं के बारे में ईमानदार',
  featureHonestBody:
    'नमूना जानकारी साफ तौर पर चिह्नित है। सहायक कभी पात्रता की गारंटी नहीं देता और सरकारी कर्मचारियों की जगह फैसला नहीं करता — आपका केस कार्यालय ही तय करेगा।',
  helpImproveTitle: 'सुधार में हमारी मदद करें',
  helpImproveBody:
    'कोई जवाब गलत लगता है? या कोई सुझाव है? किसी भी पेज के ऊपर वाला प्रतिक्रिया लिंक इस्तेमाल करें — हर शिकायत की समीक्षा होती है।',
  servicesTitle: 'सरकारी सेवाएं खोजें',
  servicesIntro:
    'विषय के अनुसार देखें या सेवा खोजें। हर प्रविष्टि में किसकी मदद होती है, मूल कदम, अक्सर चाहिए दस्तावेज़, और आधिकारिक स्रोत का लिंक होता है।',
  searchPlaceholder: 'सेवाएं खोजें — जैसे "पहचान पत्र नवीनीकरण" या "किराया सहायता"…',
  searchServices: 'सरकारी सेवाएं खोजें',
  clearSearch: 'खोज साफ करें',
  filterByTopic: 'विषय के अनुसार छानें',
  allTopics: 'सभी विषय',
  sampleDataWarning:
    'नीचे की सभी सेवाएं इस डेमो के लिए नमूना डेटा इस्तेमाल करती हैं। जानकारी पुरानी हो सकती है — हमेशा आधिकारिक सरकारी वेबसाइट पर पुष्टि करें।',
  loadingServices: 'सेवाएं लोड हो रही हैं…',
  noServicesTitle: 'आपकी खोज से मिलती कोई सेवा नहीं',
  noServicesBody:
    'कोई और शब्द या विषय आज़माएं, या AI सहायक से पूछें — वह नमूना जानकारी खोजकर बताएगा।',
  viewDetails: 'कदम और दस्तावेज़ देखें',
  hideDetails: 'विवरण छिपाएं',
  whoItHelps: 'किसकी मदद करता है',
  basicSteps: 'मूल कदम',
  docsNeeded: 'अक्सर चाहिए दस्तावेज़',
  docsUnknown: 'ज्ञात नहीं — आधिकारिक स्रोत देखें या कार्यालय से पूछें।',
  noOfficialLink: 'आधिकारिक लिंक दर्ज नहीं है — कार्यालय से सीधे पुष्टि करें।',
  officialSource: 'आधिकारिक स्रोत',
  sampleBadge: 'नमूना जानकारी — सत्यापित नहीं',
  verifiedBadge: 'सत्यापित',
  tamilNeedsReview: 'हिंदी अनुवाद की समीक्षा आवश्यक है',
  tamilUnavailable: 'हिंदी अनुवाद अभी उपलब्ध नहीं — अंग्रेजी में दिखाया जा रहा है।',
  assistantTitle: 'AI सहायक',
  assistantIntro:
    'आसान भाषा में सवाल पूछें। सहायक इस ऐप की सेवा जानकारी के आधार पर जवाब देता है; पुष्टि न हो सकने पर अंदाज़ा लगाने के बजाय साफ बताता है।',
  assistantDisclaimer:
    'यह सहायक केवल सामान्य जानकारी देता है — कानूनी, वित्तीय या आधिकारिक सलाह नहीं। यह पात्रता की गारंटी नहीं देता और सरकारी एजेंसी के लिए फैसला नहीं करता। आधार नंबर, पैन या केस नंबर जैसी निजी जानकारी चैट में साझा न करें।',
  chatName: 'CivicAssist चैट',
  chatNotice: 'जवाब नमूना डेटा से आते हैं — आधिकारिक स्रोतों से पुष्टि करें',
  clearChat: 'चैट साफ करें',
  chatEmptyTitle: 'सरकारी सेवाओं के बारे में पूछें',
  chatEmptyBody:
    'नीचे दिए सुझावों में से कोई आज़माएं या अपना सवाल लिखें। मैं इस ऐप की नमूना जानकारी के आधार पर आसान भाषा में जवाब देता हूं।',
  suggestedQuestions: 'सुझाए गए सवाल:',
  moreQuestions: 'और देखने लायक सवाल',
  chatInput: 'सहायक से आपका सवाल',
  chatPlaceholder: 'अपना सवाल लिखें…',
  lookingThrough: 'सेवा जानकारी देख रहा हूं…',
  sourcesFromApp: 'इस ऐप के स्रोत:',
  sampleTag: '(नमूना)',
  demoNotice: 'डेमो मोड — यह AI जवाब नहीं; इस ऐप के नमूना डेटा से बना नमूना जवाब है।',
  reportAnswer: 'इस जवाब में समस्या की रिपोर्ट करें',
  noPersonalChat:
    'आधार नंबर या पैन जैसी निजी जानकारी यहां साझा न करें। सहायक पात्रता तय नहीं कर सकता — वह सरकारी कार्यालय ही करेगा।',
  feedbackTitle: 'प्रतिक्रिया भेजें',
  feedbackIntro:
    'सहायक का गलत जवाब रिपोर्ट करें, पुरानी सेवा जानकारी बताएं, या सुझाव साझा करें। आपकी प्रतिक्रिया CivicAssist को सटीक और उपयोगी रखने में मदद करती है।',
  feedbackFormTitle: 'प्रतिक्रिया फॉर्म',
  feedbackKind: 'किस तरह की प्रतिक्रिया?',
  feedbackGeneral: 'सामान्य प्रतिक्रिया',
  feedbackIncorrect: 'गलत जवाब की रिपोर्ट करें',
  feedbackGeneralPlaceholder: 'अपना सुझाव, सवाल या समस्या साझा करें…',
  feedbackIncorrectPlaceholder:
    'क्या गलत था, और हो सके तो बेहतर जानकारी कहां मिली, वर्णन करें…',
  feedbackCompactPlaceholder: 'इस जवाब में क्या गलत या बेकार था, बताएं…',
  feedbackGeneralLabel: 'आपकी प्रतिक्रिया',
  feedbackIncorrectLabel: 'क्या गलत था, वर्णन करें',
  sending: 'भेजा जा रहा है…',
  submitFeedback: 'प्रतिक्रिया भेजें',
  feedbackSuccess:
    'धन्यवाद — आपकी प्रतिक्रिया दर्ज हो गई। इससे CivicAssist को बेहतर बनाने में मदद मिलती है।',
  feedbackNoPersonal:
    'कृपया सामाजिक सुरक्षा नंबर, पता या केस नंबर जैसी निजी जानकारी न जोड़ें।',
  footerDisclaimer:
    'CivicAssist एक डेमो ऐप है जो नमूना सरकारी सेवा डेटा से बना है। यहां कुछ भी आधिकारिक, सत्यापित या ताज़ा नहीं है। जानकारी हमेशा अपने क्षेत्र की आधिकारिक सरकारी वेबसाइट या कार्यालय से सीधे पुष्टि करें।',
  footerPrivacy:
    'CivicAssist — एक नागरिक सेवा डेमो ऐप। न्यूनतम डेटा: चैट में निजी जानकारी नहीं मांगते; सिर्फ प्रतिक्रिया संदेश सेव होते हैं।',
  tryAgain: 'फिर कोशिश करें',
  genericError: 'कुछ गड़बड़ हो गई। कृपया फिर कोशिश करें।',
  catEducation: 'शिक्षा',
  catHealthcare: 'स्वास्थ्य',
  catHousing: 'आवास',
  catJobs: 'रोजगार',
  catDocuments: 'दस्तावेज़',
};

export const UI_STRINGS: Record<UiLanguage, typeof en> = { en, ta, hi };

export type Strings = typeof en;

export function getStrings(lang: UiLanguage): Strings {
  return UI_STRINGS[lang] ?? en;
}

export function categoryLabel(key: string, lang: UiLanguage): string {
  const map: Record<string, Record<UiLanguage, string>> = {
    education: { en: en.catEducation, ta: ta.catEducation, hi: hi.catEducation },
    healthcare: { en: en.catHealthcare, ta: ta.catHealthcare, hi: hi.catHealthcare },
    housing: { en: en.catHousing, ta: ta.catHousing, hi: hi.catHousing },
    jobs: { en: en.catJobs, ta: ta.catJobs, hi: hi.catJobs },
    documents: { en: en.catDocuments, ta: ta.catDocuments, hi: hi.catDocuments },
  };
  return map[key]?.[lang] ?? key;
}

export function categoryIcon(key: string): string {
  const icons: Record<string, string> = {
    education: '🎓',
    healthcare: '🏥',
    housing: '🏠',
    jobs: '💼',
    documents: '📄',
  };
  return icons[key] ?? '🏛️';
}
