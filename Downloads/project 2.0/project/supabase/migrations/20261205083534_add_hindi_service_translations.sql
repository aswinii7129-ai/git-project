/*
# Add Hindi translations to government services

1. Modified Tables
- `government_services`: adds nullable Hindi (hi) columns:
  - `title_hi`, `summary_hi`, `who_it_helps_hi` (text[]), `steps_hi` (text[]), `required_documents_hi` (text[])
- Updates the 15 existing sample rows with Hindi translations referenced by their stable `slug`.
- Columns are nullable so future rows can be English-only; the UI falls back to English and says so.

2. Security
- No policy or grant changes; columns inherit the existing public-read policy.

3. Notes
- Hindi translations are SAMPLE translations needing review; the UI labels them as such and never presents them as officially translated.
*/

ALTER TABLE government_services
  ADD COLUMN IF NOT EXISTS title_hi text,
  ADD COLUMN IF NOT EXISTS summary_hi text,
  ADD COLUMN IF NOT EXISTS who_it_helps_hi text[],
  ADD COLUMN IF NOT EXISTS steps_hi text[],
  ADD COLUMN IF NOT EXISTS required_documents_hi text[];

UPDATE government_services SET
  title_hi = 'राज्य पहचान पत्र का नवीनीकरण (State ID Card Renewal)',
  summary_hi = 'नमूना जानकारी: राज्य पहचान पत्र को डाक से या कार्यालय में कैसे नवीनीकरण करें, जिसमें शुल्क और प्रक्रिया का समय शामिल है।',
  who_it_helps_hi = ARRAY['जिनका राज्य पहचान पत्र समाप्त हो रहा है या हो गया है', 'जो लोग गाड़ी नहीं चलाते'],
  steps_hi = ARRAY['आधिकारिक DMV पेज पर पात्रता जांचें', 'पहचान और निवास के प्रमाण इकट्ठा करें', 'ऑनलाइन या डाक से आवेदन भेजें', 'नवीनीकरण शुल्क भरें'],
  required_documents_hi = ARRAY['वर्तमान या समाप्त हो चुका राज्य पहचान पत्र', 'पते का प्रमाण (बिजली बिल या किराया अनुबंध)', 'शुल्क के लिए भुगतान']
WHERE slug = 'sample-renew-id-card';

UPDATE government_services SET
  title_hi = 'अमेरिकी पासपोर्ट के लिए आवेदन (U.S. Passport)',
  summary_hi = 'नमूना जानकारी: पहली बार पासपोर्ट के लिए आवेदन करने के चरण, जिसमें कहाँ आवेदन करें और कौन-से दस्तावेज़ चाहिए, शामिल है।',
  who_it_helps_hi = ARRAY['पहली बार आवेदन करने वाले', 'जिनका पासपोर्ट 15 साल से अधिक पहले समाप्त हो गया था'],
  steps_hi = ARRAY['फॉर्म DS-11 भरें', 'स्वीकृति केंद्र में व्यक्तिगत रूप से आवेदन करें', 'नागरिकता और पहचान का प्रमाण दें', 'आवेदन शुल्क भरें'],
  required_documents_hi = ARRAY['नागरिकता का प्रमाण (जन्म प्रमाणपत्र)', 'फोटो पहचान पत्र', 'पासपोर्ट फोटो', 'शुल्क']
WHERE slug = 'sample-apply-passport';

UPDATE government_services SET
  title_hi = 'ड्राइविंग लाइसेंस का नवीनीकरण (Driver''s License Renewal)',
  summary_hi = 'नमूना जानकारी: ड्राइविंग लाइसेंस ऑनलाइन या व्यक्तिगत रूप से कैसे नवीनीकरण करें, और समय से पहले नवीनीकरण कब अनुमत है।',
  who_it_helps_hi = ARRAY['जिनका लाइसेंस जल्द समाप्त हो रहा है'],
  steps_hi = ARRAY['नवीनीकरण की समय-सीमा जांचें', 'आवेदन फॉर्म भरें', 'शुल्क भरें', 'नया लाइसेंस डाक से प्राप्त करें'],
  required_documents_hi = ARRAY['वर्तमान ड्राइविंग लाइसेंस', 'पता बदला हो तो पते का प्रमाण']
WHERE slug = 'sample-renew-drivers-license';

UPDATE government_services SET
  title_hi = 'स्वास्थ्य बीमा प्राप्त करें या नवीनीकरण करें (Health Coverage)',
  summary_hi = 'नमूना जानकारी: बीमा मार्केटप्लेस या राज्य कार्यक्रमों के माध्यम से सार्वजनिक स्वास्थ्य बीमा प्राप्त करना या नवीनीकरण करना।',
  who_it_helps_hi = ARRAY['बिना बीमा वाले व्यक्ति और परिवार', 'जिनकी आय हाल ही में बदली है'],
  steps_hi = ARRAY['मार्केटप्लेस खाता बनाएं या लॉगिन करें', 'परिवार और आय की जानकारी के साथ आवेदन भरें', 'उपलब्ध योजनाओं और पात्रता सूचनाओं की समीक्षा करें', 'योजना चुनें या नवीनीकरण की पुष्टि करें'],
  required_documents_hi = ARRAY['आय की जानकारी', 'आवेदकों के सामाजिक सुरक्षा नंबर', 'लागू होने पर आप्रवासन दस्तावेज़']
WHERE slug = 'sample-renew-health-coverage';

UPDATE government_services SET
  title_hi = 'सामुदायिक स्वास्थ्य क्लिनिक खोजें (Community Health Clinic)',
  summary_hi = 'नमूना जानकारी: सरकारी वित्त पोषित सामुदायिक स्वास्थ्य केंद्र खोजें जो आय के अनुसार शुल्क पर इलाज देते हैं।',
  who_it_helps_hi = ARRAY['बिना बीमा वाले लोग', 'कम लागत में प्राथमिक इलाज चाहने वाले'],
  steps_hi = ARRAY['आधिकारिक क्लिनिक खोज उपकरण का उपयोग करें', 'समय और सेवाओं की पुष्टि के लिए क्लिनिक से संपर्क करें', 'मेडिकल रिकॉर्ड और वर्तमान दवाएं साथ लाएं'],
  required_documents_hi = ARRAY['हो तो फोटो पहचान पत्र', 'वर्तमान दवाओं की सूची']
WHERE slug = 'sample-find-community-clinic';

UPDATE government_services SET
  title_hi = 'टीकाकरण के रिकॉर्ड प्राप्त करें (Vaccination Records)',
  summary_hi = 'नमूना जानकारी: राज्य के रजिस्टरों से अपने या अपने बच्चे के टीकाकरण रिकॉर्ड की प्रतियां प्राप्त करना।',
  who_it_helps_hi = ARRAY['टीकाकरण का प्रमाण चाहने वाले', 'माता-पिता और अभिभावक'],
  steps_hi = ARRAY['अपने राज्य का टीकाकरण रजिस्टर पहचानें', 'ऑनलाइन या फोन से रिकॉर्ड का अनुरोध करें', 'रजिस्टर में न होने पर पुराने डॉक्टरों से मांगें'],
  required_documents_hi = ARRAY['नाम और जन्म तिथि', 'पुराने उपचार देने वाले की जानकारी']
WHERE slug = 'sample-vaccination-records';

UPDATE government_services SET
  title_hi = 'संघीय छात्र सहायता (FAFSA) के लिए आवेदन',
  summary_hi = 'नमूना जानकारी: अनुदान, ऋण और वर्क-स्टडी प्राप्त करने के लिए फ्री एप्लीकेशन फॉर फेडरल स्टूडेंट एड (FAFSA) फॉर्म भरना।',
  who_it_helps_hi = ARRAY['कॉलेज के विद्यार्थी और प्रवेश लेने वाले', 'विद्यार्थियों के माता-पिता'],
  steps_hi = ARRAY['FSA ID बनाएं', 'टैक्स और आय के दस्तावेज़ इकट्ठा करें', 'FAFSA फॉर्म ऑनलाइन भरें', 'अपनी छात्र सहायता रिपोर्ट की समीक्षा करें'],
  required_documents_hi = ARRAY['सामाजिक सुरक्षा नंबर', 'टैक्स रिटर्न और आय के रिकॉर्ड', 'बिना कर वाली आय के रिकॉर्ड']
WHERE slug = 'sample-apply-fafsa';

UPDATE government_services SET
  title_hi = 'वयस्क शिक्षा और GED कार्यक्रम (Adult Education & GED)',
  summary_hi = 'नमूना जानकारी: मुफ्त वयस्क साक्षरता, हाई स्कूल समकक्षता (GED), और अंग्रेजी भाषा कक्षाएं खोजना।',
  who_it_helps_hi = ARRAY['हाई स्कूल समकक्षता चाहने वाले वयस्क', 'अंग्रेजी सीखने के इच्छुक लोग'],
  steps_hi = ARRAY['अपने राज्य की वयस्क शिक्षा निर्देशिका खोजें', 'पंजीकरण के लिए स्थानीय कार्यक्रम से संपर्क करें', 'मांगे जाने पर स्तर परीक्षा दें'],
  required_documents_hi = ARRAY['फोटो पहचान पत्र', 'कुछ कार्यक्रमों में निवास का प्रमाण']
WHERE slug = 'sample-adult-education';

UPDATE government_services SET
  title_hi = 'स्कूल भोजन और पोषण कार्यक्रम (School Meals)',
  summary_hi = 'नमूना जानकारी: बच्चों के लिए मुफ्त या कम कीमत वाले स्कूल भोजन और ग्रीष्मकालीन भोजन कार्यक्रमों के लिए आवेदन करना।',
  who_it_helps_hi = ARRAY['स्कूल जाने वाले बच्चों वाले परिवार', 'कम आय वाले परिवार'],
  steps_hi = ARRAY['स्कूल जिले से आवेदन फॉर्म मांगें', 'घर के सदस्यों और आय की जानकारी दें', 'शैक्षणिक वर्ष में कभी भी आवेदन करें'],
  required_documents_hi = ARRAY['घर की आय की जानकारी', 'बच्चों के नाम और उम्र']
WHERE slug = 'sample-school-meal-programs';

UPDATE government_services SET
  title_hi = 'किराया सहायता के लिए आवेदन (Rental Assistance)',
  summary_hi = 'नमूना जानकारी: हाउसिंग चॉइस वाउचर और आपातकालीन किराया सहायता कार्यक्रम; प्रतीक्षा सूची कैसे काम करती है।',
  who_it_helps_hi = ARRAY['कम आय वाले किरायेदार', 'बेघर होने के खतरे वाले परिवार'],
  steps_hi = ARRAY['स्थानीय हाउसिंग एजेंसी से संपर्क करें', 'सूची खुलने पर प्रतीक्षा सूची में नाम लिखवाएं', 'परिवार और आय की जानकारी दें', 'एजेंसी के अनुरोधों का तुरंत जवाब दें'],
  required_documents_hi = ARRAY['आय का प्रमाण', 'परिवार के सदस्यों की पहचान', 'किराया इतिहास']
WHERE slug = 'sample-rental-assistance';

UPDATE government_services SET
  title_hi = 'बिजली/ऊर्जा बिल सहायता (LIHEAP)',
  summary_hi = 'नमूना जानकारी: कम आय वाले घरों के लिए ऊर्जा सहायता कार्यक्रम (LIHEAP) गर्मी और ठंडक के बिलों में मदद करता है।',
  who_it_helps_hi = ARRAY['अधिक ऊर्जा लागत वाले परिवार', 'छोटे बच्चों या बुजुर्गों वाले परिवार'],
  steps_hi = ARRAY['स्थानीय LIHEAP प्रदाता खोजें', 'आय और बिल के दस्तावेज़ इकट्ठा करें', 'खुले समय में आवेदन करें', 'आवेदन की स्थिति का पता करें'],
  required_documents_hi = ARRAY['हाल के बिजली/ईंधन बिल', 'घर की आय का प्रमाण', 'फोटो पहचान पत्र']
WHERE slug = 'sample-utility-help';

UPDATE government_services SET
  title_hi = 'किरायेदारों के अधिकार और बेदखली सहायता (Tenant Rights)',
  summary_hi = 'नमूना जानकारी: राज्य के किरायेदार अधिकार गाइड और बेदखली मामलों के लिए मुफ्त या कम लागत वाली कानूनी सहायता खोजना।',
  who_it_helps_hi = ARRAY['बेदखली का सामना कर रहे किरायेदार', 'मरम्मत या रहने की स्थिति को लेकर विवाद में शामिल किरायेदार'],
  steps_hi = ARRAY['अपने राज्य की किरायेदार अधिकार गाइड पढ़ें', 'स्थानीय लीगल एड कार्यालय से संपर्क करें', 'किराया अनुबंध और भुगतान रिकॉर्ड इकट्ठा करें', 'सभी अदालत की तारीखों में शामिल हों'],
  required_documents_hi = ARRAY['किराया अनुबंध', 'किराया भुगतान रिकॉर्ड', 'मकान मालिक से संवाद']
WHERE slug = 'sample-tenant-rights';

UPDATE government_services SET
  title_hi = 'रोजगार केंद्र खोजें (American Job Centers)',
  summary_hi = 'नमूना जानकारी: स्थानीय American Job Centers में मुफ्त नौकरी खोज सहायता, रिज्यूमे कार्यशालाएं, और प्रशिक्षण रेफरल।',
  who_it_helps_hi = ARRAY['नौकरी खोजने वाले', 'करियर बदलने वाले'],
  steps_hi = ARRAY['आधिकारिक केंद्र खोज उपकरण का उपयोग करें', 'केंद्र में जाकर या कॉल करके पंजीकरण करें', 'करियर काउंसलर से मिलें', 'कार्यशालाओं या प्रशिक्षण में भाग लें'],
  required_documents_hi = ARRAY['फोटो पहचान पत्र', 'हो तो रिज्यूमे']
WHERE slug = 'sample-find-job-center';

UPDATE government_services SET
  title_hi = 'बेरोजगारी लाभ के लिए आवेदन (Unemployment Benefits)',
  summary_hi = 'नमूना जानकारी: बेरोजगारी बीमा के दावे आम तौर पर कैसे काम करते हैं और अपने राज्य में कहाँ आवेदन करें।',
  who_it_helps_hi = ARRAY['अपने दोष से नहीं, नौकरी खोने वाले कर्मचारी'],
  steps_hi = ARRAY['राज्य के बेरोजगारी कार्यालय में दावा दर्ज करें', 'काम और वेतन का इतिहास दें', 'साप्ताहिक/द्विसाप्ताहिक प्रमाणन करें', 'कोई भी काम और कमाई रिपोर्ट करें'],
  required_documents_hi = ARRAY['सामाजिक सुरक्षा नंबर', 'पिछले 18 महीनों का काम का इतिहास', 'डायरेक्ट जमा के लिए बैंक विवरण']
WHERE slug = 'sample-file-unemployment';

UPDATE government_services SET
  title_hi = 'कार्यबल प्रशिक्षण कार्यक्रमों में पंजीकरण (Workforce Training)',
  summary_hi = 'नमूना जानकारी: कार्यबल विकास बोर्डों के माध्यम से मुफ्त/सब्सिडी वाले प्रशिक्षण कार्यक्रम; नौकरी खोने वालों के लिए भी उपलब्ध।',
  who_it_helps_hi = ARRAY['नौकरी खोने वाले कर्मचारी', 'काम की दुनिया में नए युवा'],
  steps_hi = ARRAY['स्थानीय कार्यबल विकास बोर्ड से संपर्क करें', 'पात्रता साक्षात्कार पूरा करें', 'मान्यता प्राप्त प्रशिक्षण प्रदाता चुनें', 'कर्मचारियों की सहायता से नामांकन कराएं'],
  required_documents_hi = ARRAY['उम्र और निवास का प्रमाण', 'आय या नौकरी छंटनी के दस्तावेज़']
WHERE slug = 'sample-job-training-programs';