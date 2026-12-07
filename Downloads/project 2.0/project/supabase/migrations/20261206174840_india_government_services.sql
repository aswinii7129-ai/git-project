/*
# Replace US sample services with Indian government services

1. Purpose
- Updates all 15 sample service rows to Indian government services (Aadhaar, passport, PM-JAY, PMAY, MGNREGA, etc.) with official Indian government links (.gov.in).
- Also updates the Tamil and Hindi translation columns in the same pass, so all three languages show Indian content.
- Slugs are intentionally NOT changed — they are stable identifiers, and replaying earlier seed/translation migrations on a fresh rebuild still resolves correctly before this one runs.
- All rows remain `verified = false` (SAMPLE / UNVERIFIED).

2. Tables modified
- `government_services`: UPDATE only — no schema change, no row deletion.

3. Security
- No policy or grant changes.
*/

UPDATE government_services SET
  title = 'Aadhaar Card Enrollment or Update',
  summary = 'Sample entry: How to enroll for Aadhaar or update your name, address, or other details at an Aadhaar Seva Kendra, including fees and documents.',
  who_it_helps = ARRAY['Anyone without an Aadhaar card','People whose details (name, address, mobile) have changed'],
  steps = ARRAY['Book an appointment or visit an Aadhaar Seva Kendra','Fill the enrollment or update form','Provide documents for proof of identity and address','Give biometric details and track the update online'],
  required_documents = ARRAY['Proof of identity (PAN card, voter ID, or passport)','Proof of address (utility bill, bank passbook, or rent agreement)'],
  official_url = 'https://uidai.gov.in',
  agency = 'Unique Identification Authority of India (UIDAI)',
  updated_at = now(),
  title_ta = 'ஆதார் அட்டை பதிவு அல்லது திருத்தம் (Aadhaar Card Enrollment/Update)',
  summary_ta = 'மாதிரி விவரம்: ஆதார் சேவா கேந்திராவில் புதிய ஆதார் பதிவு அல்லது பெயர், முகவரி விவரங்களைத் திருத்துவது எப்படி, கட்டணம் மற்றும் ஆவணங்கள் உட்பட.',
  who_it_helps_ta = ARRAY['ஆதார் அட்டை இல்லாதவர்கள்','பெயர், முகவரி, கைபேசி எண் மாறியவர்கள்'],
  steps_ta = ARRAY['நேர்முக சந்திப்பு பதிவு செய்யவும் அல்லது ஆதார் சேவா கேந்திரத்திற்குச் செல்லவும்','பதிவு/திருத்தப் படிவத்தை நிரப்பவும்','அடையாள மற்றும் முகவரி ஆவணங்களை வழங்கவும்','உயிரியல் தகவல்களை வழங்கி ஆன்லைனில் நிலையைக் கண்காணிக்கவும்'],
  required_documents_ta = ARRAY['அடையாளச் சான்று (PAN அட்டை, வாக்காளர் அட்டை அல்லது கடவுச்சீட்டு)','முகவரிச் சான்று (மின்கட்டண ரசீது, வங்கி பாஸ்புக் அல்லது வாடகை ஒப்பந்தம்)'],
  title_hi = 'आधार कार्ड नामांकन या अपडेट (Aadhaar Card Enrollment/Update)',
  summary_hi = 'नमूना जानकारी: आधार सेवा केंद्र पर नया आधार बनवाना या नाम, पता जैसी जानकारी अपडेट करना, शुल्क और दस्तावेज़ों के साथ।',
  who_it_helps_hi = ARRAY['जिनके पास आधार कार्ड नहीं है','जिनकी जानकारी (नाम, पता, मोबाइल) बदली है'],
  steps_hi = ARRAY['अपॉइंटमेंट लें या आधार सेवा केंद्र जाएं','नामांकन/अपडेट फॉर्म भरें','पहचान और पते के दस्तावेज़ दें','बायोमेट्रिक जानकारी दें और अपडेट ऑनलाइन ट्रैक करें'],
  required_documents_hi = ARRAY['पहचान का प्रमाण (PAN कार्ड, वोटर आईडी या पासपोर्ट)','पते का प्रमाण (बिजली बिल, बैंक पासबुक या किराया अनुबंध)']
WHERE slug = 'sample-renew-id-card';

UPDATE government_services SET
  title = 'Apply for an Indian Passport',
  summary = 'Sample entry: Applying for a fresh or re-issue passport through Passport Seva, including documents, fee, and police verification.',
  who_it_helps = ARRAY['First-time applicants','People whose passport expired or pages ran out'],
  steps = ARRAY['Register on the Passport Seva portal','Fill the application and pay the fee','Book an appointment at a Passport Seva Kendra','Attend with original documents; police verification follows where required'],
  required_documents = ARRAY['Proof of address (Aadhaar, utility bill)','Proof of date of birth (birth certificate, Class 10 certificate)','ID copy and fee payment'],
  official_url = 'https://www.passportindia.gov.in',
  agency = 'Ministry of External Affairs (Passport Seva)',
  updated_at = now(),
  title_ta = 'இந்திய கடவுச்சீட்டு விண்ணப்பம் (Indian Passport)',
  summary_ta = 'மாதிரி விவரம்: பாஸ்போர்ட் சேவா வழியாக புதிய கடவுச்சீட்டு அல்லது மறு-வெளியீடு விண்ணப்பம்; ஆவணங்கள், கட்டணம், காவல்துறை சான்று உட்பட.',
  who_it_helps_ta = ARRAY['முதல் முறை விண்ணப்பதாரர்கள்','கடவுச்சீட்டு காலவாதியானவர்கள் அல்லது பக்கங்கள் தீர்ந்தவர்கள்'],
  steps_ta = ARRAY['பாஸ்போர்ட் சேவா தளத்தில் பதிவு செய்யவும்','விண்ணப்பம் நிரப்பி கட்டணம் செலுத்தவும்','பாஸ்போர்ட் சேவா கேந்திரத்தில் நேர்முக சந்திப்பு பதிவு செய்யவும்','அசல் ஆவணங்களுடன் வரவும்; தேவைப்பட்டால் காவல்துறை சான்று பின்பற்றப்படும்'],
  required_documents_ta = ARRAY['முகவரிச் சான்று (ஆதார், மின்கட்டண ரசீது)','பிறந்த தேதிச் சான்று (பிறப்புச் சான்றிதழ், 10ஆம் வகுப்பு சான்றிதழ்)','அடையாள நகல் மற்றும் கட்டணம்'],
  title_hi = 'भारतीय पासपोर्ट के लिए आवेदन (Indian Passport)',
  summary_hi = 'नमूना जानकारी: पासपोर्ट सेवा पोर्टल से नया या री-इश्यू पासपोर्ट के लिए आवेदन; दस्तावेज़, शुल्क और पुलिस सत्यापन शामिल।',
  who_it_helps_hi = ARRAY['पहली बार आवेदक','जिनका पासपोर्ट समाप्त हो गया या पन्ने पूरे हो गए'],
  steps_hi = ARRAY['पासपोर्ट सेवा पोर्टल पर रजिस्टर करें','आवेदन भरें और शुल्क चुकाएं','पासपोर्ट सेवा केंद्र में अपॉइंटमेंट लें','मूल दस्तावेज़ों के साथ पहुंचें; जहां जरूरी हो पुलिस सत्यापन बाद में'],
  required_documents_hi = ARRAY['पते का प्रमाण (आधार, बिजली बिल)','जन्म तिथि का प्रमाण (जन्म प्रमाणपत्र, 10वीं का प्रमाणपत्र)','पहचान पत्र की प्रति और शुल्क']
WHERE slug = 'sample-apply-passport';

UPDATE government_services SET
  title = 'Driving Licence Services (Sarathi Parivahan)',
  summary = 'Sample entry: Applying for a learner licence, permanent driving licence, or renewal through the Parivahan Sarathi portal.',
  who_it_helps = ARRAY['New drivers applying for a learner licence','Licence holders renewing an expiring licence'],
  steps = ARRAY['Visit the Parivahan Sarathi portal and select your state','Fill the application and upload documents','Book a slot for the test or appointment at the RTO','Pay the fee online and track your licence'],
  required_documents = ARRAY['Age and address proof (Aadhaar, birth certificate)','Medical certificate (Form 1A) where required','Passport-size photos'],
  official_url = 'https://parivahan.gov.in',
  agency = 'Ministry of Road Transport & Highways (Sarathi)',
  updated_at = now(),
  title_ta = 'ஓட்டுநர் உரிமச் சேவைகள் (Sarathi Parivahan)',
  summary_ta = 'மாதிரி விவரம்: கற்றல் உரிமம், நிரந்தர ஓட்டுநர் உரிமம் அல்லது புதுப்பித்தல் — பரிவாகன் சரதி தளத்தில்.',
  who_it_helps_ta = ARRAY['புதிய ஓட்டுநர்கள்','உரிமம் காலவாதியாகும் நபர்கள்'],
  steps_ta = ARRAY['பரிவாகன் சரதி தளத்தில் உங்கள் மாநிலத்தைத் தேர்ந்தெடுக்கவும்','விண்ணப்பம் நிரப்பி ஆவணங்களைப் பதிவேற்றவும்','RTO இல் தேர்வு/சந்திப்புக்கு நேரம் பதிவு செய்யவும்','கட்டணம் ஆன்லைனில் செலுத்தி உரிமத்தைக் கண்காணிக்கவும்'],
  required_documents_ta = ARRAY['வயது மற்றும் முகவரிச் சான்று (ஆதார், பிறப்புச் சான்றிதழ்)','தேவைப்பட்டால் மருத்துவச் சான்றிதழ் (படிவம் 1A)','பாஸ்போர்ட் அளவு புகைப்படங்கள்'],
  title_hi = 'ड्राइविंग लाइसेंस सेवाएं (Sarathi Parivahan)',
  summary_hi = 'नमूना जानकारी: परिवहन सरथी पोर्टल से लर्नर लाइसेंस, स्थायी ड्राइविंग लाइसेंस या नवीनीकरण।',
  who_it_helps_hi = ARRAY['नए ड्राइवर','लाइसेंस नवीनीकरण करने वाले'],
  steps_hi = ARRAY['परिवहन सरथी पोर्टल पर अपना राज्य चुनें','आवेदन भरें और दस्तावेज़ अपलोड करें','RTO में टेस्ट/अपॉइंटमेंट के लिए स्लॉट बुक करें','शुल्क ऑनलाइन चुकाएं और लाइसेंस ट्रैक करें'],
  required_documents_hi = ARRAY['उम्र और पते का प्रमाण (आधार, जन्म प्रमाणपत्र)','जहां जरूरी हो मेडिकल प्रमाणपत्र (फॉर्म 1A)','पासपोर्ट साइज फोटो']
WHERE slug = 'sample-renew-drivers-license';

UPDATE government_services SET
  title = 'Ayushman Bharat (PM-JAY) Health Coverage',
  summary = 'Sample entry: Checking eligibility and getting free treatment coverage up to Rs. 5 lakh per family per year under PM-JAY.',
  who_it_helps = ARRAY['Low-income families listed in SECC data','Families needing cashless treatment at empanelled hospitals'],
  steps = ARRAY['Check eligibility on the PM-JAY portal or at a nearby empanelled hospital','Verify with Aadhaar and ration details','Get your Ayushman card made','Use it for cashless treatment at any empanelled hospital'],
  required_documents = ARRAY['Aadhaar card','Ration card or SECC-related details','Mobile number registered in your name'],
  official_url = 'https://pmjay.gov.in',
  agency = 'National Health Authority',
  updated_at = now(),
  title_ta = 'ஆயுஷ்மான் பாரத் (PM-JAY) சுகாதாரக் காப்பீடு',
  summary_ta = 'மாதிரி விவரம்: PM-JAY கீழ் ஒரு குடும்பத்திற்கு ஆண்டுக்கு ரூ.5 லட்சம் வரை இலவச சிகிச்சை பெறத் தகுதியைச் சரிபார்த்தல்.',
  who_it_helps_ta = ARRAY['SECC பட்டியலில் உள்ள குறைந்த வருமானக் குடும்பங்கள்','இணைக்கப்பட்ட மருத்துவமனைகளில் கட்டணமின்றி சிகிச்சை தேவைப்படுவோர்'],
  steps_ta = ARRAY['PM-JAY தளத்தில் அல்லது அருகிலுள்ள இணைந்த மருத்துவமனையில் குடும்பத் தகுதியைச் சரிபார்க்கவும்','ஆதார் மற்றும் ரேஷன் விவரங்களுடன் சரிபார்க்கவும்','ஆயுஷ்மான் கார்டு செய்து கொள்ளவும்','எந்த இணைந்த மருத்துவமனையிலும் கட்டணமின்றி சிகிச்சைக்குப் பயன்படுத்தவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','ரேஷன் கார்டு அல்லது SECC தொடர்பான விவரங்கள்','உங்கள் பெயரில் பதிவான கைபேசி எண்'],
  title_hi = 'आयुष्मान भारत (PM-JAY) स्वास्थ्य कवरेज',
  summary_hi = 'नमूना जानकारी: PM-JAY के तहत प्रति परिवार प्रति वर्ष 5 लाख रुपये तक मुफ्त इलाज की पात्रता जांचना।',
  who_it_helps_hi = ARRAY['SECC सूची में शामिल कम आय वाले परिवार','पैनलबद्ध अस्पतालों में कैशलेस इलाज चाहने वाले'],
  steps_hi = ARRAY['PM-JAY पोर्टल या नजदीकी पैनलबद्ध अस्पताल में परिवार की पात्रता जांचें','आधार और राशन विवरण से सत्यापित करें','आयुष्मान कार्ड बनवाएं','किसी भी पैनलबद्ध अस्पताल में कैशलेस इलाज के लिए इस्तेमाल करें'],
  required_documents_hi = ARRAY['आधार कार्ड','राशन कार्ड या SECC संबंधी विवरण','आपके नाम का रजिस्टर्ड मोबाइल नंबर']
WHERE slug = 'sample-renew-health-coverage';

UPDATE government_services SET
  title = 'Find a Government Health Centre or Affordable Medicines',
  summary = 'Sample entry: Locating nearby government hospitals and primary health centres, and buying low-cost generic medicines at Jan Aushadhi Kendras.',
  who_it_helps = ARRAY['People seeking low-cost treatment','Anyone wanting affordable generic medicines'],
  steps = ARRAY['Use your state health portal or the district hospital directory','Visit the nearest primary health centre (PHC) for consultation','Find a Pradhan Mantri Jan Aushadhi Kendra on the official site for low-cost medicines'],
  required_documents = ARRAY['Aadhaar card if available','Any past prescriptions or medical records'],
  official_url = 'https://janaushadhi.gov.in',
  agency = 'Ministry of Health & Family Welfare / BPPI',
  updated_at = now(),
  title_ta = 'அரசு சுகாதார மையம் அல்லது குறைந்த விலை மருந்துகள்',
  summary_ta = 'மாதிரி விவரம்: அருகிலுள்ள அரசு மருத்துவமனைகள், முதன்மை சுகாதார நிலையங்கள்; ஜன் ஔஷதி கேந்திரங்களில் குறைந்த விலை மருந்துகள்.',
  who_it_helps_ta = ARRAY['குறைந்த கட்டணத்தில் சிகிச்சை தேடுபவர்கள்','மலிவான மருந்துகள் வாங்க விரும்புபவர்கள்'],
  steps_ta = ARRAY['உங்கள் மாநில சுகாதாரத் தளம் அல்லது மாவட்ட மருத்துவமனை பட்டியலைப் பயன்படுத்தவும்','அருகிலுள்ள முதன்மை சுகாதார நிலையத்தில் ஆலோசனை பெறவும்','மருந்துகளுக்கு ஜன் ஔஷதி கேந்திரத்தை இணையதளத்தில் கண்டறியவும்'],
  required_documents_ta = ARRAY['இருந்தால் ஆதார் அட்டை','பழைய மருந்து உத்தரவுகள் அல்லது மருத்துவப் பதிவுகள்'],
  title_hi = 'सरकारी स्वास्थ्य केंद्र या सस्ती दवाएं',
  summary_hi = 'नमूना जानकारी: नजदीकी सरकारी अस्पताल, प्राथमिक स्वास्थ्य केंद्र; जन औषधि केंद्रों पर कम कीमत की जेनेरिक दवाएं।',
  who_it_helps_hi = ARRAY['कम खर्च में इलाज चाहने वाले','सस्ती जेनेरिक दवाएं खरीदने वाले'],
  steps_hi = ARRAY['राज्य के स्वास्थ्य पोर्टल या जिला अस्पताल निर्देशिका का उपयोग करें','नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC) में परामर्श लें','दवाओं के लिए जन औषधि केंद्र वेबसाइट पर खोजें'],
  required_documents_hi = ARRAY['हो तो आधार कार्ड','पुराने पर्चे या मेडिकल रिकॉर्ड']
WHERE slug = 'sample-find-community-clinic';

UPDATE government_services SET
  title = 'Download Vaccination Certificate (CoWIN)',
  summary = 'Sample entry: Downloading your vaccination certificates through CoWIN and the Aarogya Setu / UMANG apps.',
  who_it_helps = ARRAY['People who need a vaccination certificate','Parents keeping children immunization records'],
  steps = ARRAY['Visit cowin.gov.in and sign in with your mobile number','Enter the OTP and open your certificate section','Download or print the certificate; UMANG and Aarogya Setu are alternatives'],
  required_documents = ARRAY['The mobile number used at vaccination','Name and ID used during registration'],
  official_url = 'https://cowin.gov.in',
  agency = 'Ministry of Health & Family Welfare (CoWIN)',
  updated_at = now(),
  title_ta = 'தடுப்பூசிச் சான்றிதழ் பதிவிறக்கம் (CoWIN)',
  summary_ta = 'மாதிரி விவரம்: CoWIN, Aarogya Setu / UMANG செயலிகள் வழியாக தடுப்பூசிச் சான்றிதழ்களைப் பதிவிறக்குதல்.',
  who_it_helps_ta = ARRAY['தடுப்பூசிச் சான்றிதழ் தேவைப்படுவோர்','குழந்தைகளின் தடுப்பூசிப் பதிவுகளை வைத்திருக்கும் பெற்றோர்'],
  steps_ta = ARRAY['cowin.gov.in தளத்திற்குச் சென்று கைபேசி எண்ணுடன் உள்நுழையவும்','OTP உள்ளிட்டு சான்றிதழ் பகுதியைத் திறக்கவும்','சான்றிதழைப் பதிவிறக்கம் அல்லது அச்சிடவும்; UMANG/Aarogya Setu மாற்று வழிகள்'],
  required_documents_ta = ARRAY['தடுப்பூசியின்போது பயன்படுத்திய கைபேசி எண்','பதிவின்போது பயன்படுத்திய பெயர் மற்றும் அடையாள அட்டை'],
  title_hi = 'टीकाकरण प्रमाणपत्र डाउनलोड (CoWIN)',
  summary_hi = 'नमूना जानकारी: CoWIN और Aarogya Setu / UMANG ऐप से टीकाकरण प्रमाणपत्र डाउनलोड करना।',
  who_it_helps_hi = ARRAY['टीकाकरण प्रमाणपत्र चाहने वाले','बच्चों के टीकाकरण रिकॉर्ड रखने वाले माता-पिता'],
  steps_hi = ARRAY['cowin.gov.in खोलें और मोबाइल नंबर से लॉगिन करें','OTP डालें और प्रमाणपत्र सेक्शन खोलें','प्रमाणपत्र डाउनलोड या प्रिंट करें; UMANG/Aarogya Setu विकल्प हैं'],
  required_documents_hi = ARRAY['टीकाकरण के समय इस्तेमाल मोबाइल नंबर','रजिस्ट्रेशन में इस्तेमाल नाम और पहचान']
WHERE slug = 'sample-vaccination-records';

UPDATE government_services SET
  title = 'Apply for Scholarships (National Scholarship Portal)',
  summary = 'Sample entry: Central and state scholarship schemes for students on the National Scholarship Portal, from pre-matric to postgraduate level.',
  who_it_helps = ARRAY['Students from reserved categories and minority communities','Students from low-income families'],
  steps = ARRAY['Check the schemes you qualify for on scholarships.gov.in','Register with Aadhaar, bank account, and institute details','Fill the application and upload documents','Track your application status online'],
  required_documents = ARRAY['Aadhaar card','Income certificate','Caste certificate where applicable','Bank passbook and previous marksheets'],
  official_url = 'https://scholarships.gov.in',
  agency = 'Ministry of Education / Ministry of Electronics & IT',
  updated_at = now(),
  title_ta = 'உதவித்தொகை விண்ணப்பம் (தேசிய உதவித்தொகை தளம்)',
  summary_ta = 'மாதிரி விவரம்: தேசிய உதவித்தொகை தளத்தில் மத்திய மற்றும் மாநில உதவித்தொகைத் திட்டங்கள்; பள்ளிப்படிப்பு முதல் முதுகலை வரை.',
  who_it_helps_ta = ARRAY['பிற்படுத்தப்பட்ட பிரிவு மற்றும் சிறுபான்மை மாணவர்கள்','குறைந்த வருமானக் குடும்ப மாணவர்கள்'],
  steps_ta = ARRAY['scholarships.gov.in தளத்தில் தகுதியான திட்டங்களைச் சரிபார்க்கவும்','ஆதார், வங்கிக் கணக்கு, நிறுவன விவரங்களுடன் பதிவு செய்யவும்','விண்ணப்பம் நிரப்பி ஆவணங்களைப் பதிவேற்றவும்','விண்ணப்ப நிலையை ஆன்லைனில் கண்காணிக்கவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','வருமானச் சான்றிதழ்','பொருந்தினால் சாதிச் சான்றிதழ்','வங்கி பாஸ்புக் மற்றும் முந்தைய மதிப்பெண் பட்டியல்கள்'],
  title_hi = 'छात्रवृत्ति के लिए आवेदन (नेशनल स्कॉलरशिप पोर्टल)',
  summary_hi = 'नमूना जानकारी: नेशनल स्कॉलरशिप पोर्टल पर केंद्र और राज्य की छात्रवृत्ति योजनाएं; स्कूल से पोस्टग्रैजुएट तक।',
  who_it_helps_hi = ARRAY['आरक्षित वर्ग और अल्पसंख्यक विद्यार्थी','कम आय वाले परिवारों के विद्यार्थी'],
  steps_hi = ARRAY['scholarships.gov.in पर पात्र योजनाएं देखें','आधार, बैंक खाता और संस्था विवरण से रजिस्टर करें','आवेदन भरें और दस्तावेज़ अपलोड करें','आवेदन की स्थिति ऑनलाइन देखें'],
  required_documents_hi = ARRAY['आधार कार्ड','आय प्रमाणपत्र','लागू हो तो जाति प्रमाणपत्र','बैंक पासबुक और पिछली मार्कशीट']
WHERE slug = 'sample-apply-fafsa';

UPDATE government_services SET
  title = 'Open Schooling & Adult Education (NIOS / ULLAS)',
  summary = 'Sample entry: Completing Class 10/12 through the National Institute of Open Schooling, or joining adult literacy programs under ULLAS.',
  who_it_helps = ARRAY['People who could not complete school','Working adults seeking flexible schooling'],
  steps = ARRAY['Visit nios.ac.in and register for the stream you need','Choose subjects and exam centre','Study with NIOS materials and appear for exams','For literacy classes, contact your district ULLAS / adult education centre'],
  required_documents = ARRAY['Aadhaar or other ID proof','Date of birth proof','Passport-size photos'],
  official_url = 'https://nios.ac.in',
  agency = 'Ministry of Education (NIOS)',
  updated_at = now(),
  title_ta = 'திறந்த பள்ளிக்கல்வி மற்றும் முதியோர் கல்வி (NIOS / ULLAS)',
  summary_ta = 'மாதிரி விவரம்: NIOS வழியாக 10/12ஆம் வகுப்பு முடித்தல், அல்லது ULLAS முதியோர் எழுத்தறிவுத் திட்டங்களில் சேர்தல்.',
  who_it_helps_ta = ARRAY['பள்ளிப்படிப்பை முடிக்க முடியாதவர்கள்','நெகிழ்வான கல்வி தேவைப்படும் பணியாளர்கள்'],
  steps_ta = ARRAY['nios.ac.in தளத்தில் பதிவு செய்யவும்','பாடங்களையும் தேர்வு மையத்தையும் தேர்ந்தெடுக்கவும்','NIOS பாடப்பொருள்களால் படித்துத் தேர்வு எழுதவும்','எழுத்தறிவு வகுப்புகளுக்கு மாவட்ட ULLAS மையத்தைத் தொடர்பு கொள்ளவும்'],
  required_documents_ta = ARRAY['ஆதார் அல்லது பிற அடையாளச் சான்று','பிறந்த தேதிச் சான்று','பாஸ்போர்ட் அளவு புகைப்படங்கள்'],
  title_hi = 'ओपन स्कूलिंग और वयस्क शिक्षा (NIOS / ULLAS)',
  summary_hi = 'नमूना जानकारी: NIOS से कक्षा 10/12 पूरी करना, या ULLAS वयस्क साक्षरता कार्यक्रमों में जुड़ना।',
  who_it_helps_hi = ARRAY['स्कूल पूरा न कर सके लोग','लचीली पढ़ाई चाहने वाले कामकाजी लोग'],
  steps_hi = ARRAY['nios.ac.in पर रजिस्टर करें','विषय और परीक्षा केंद्र चुनें','NIOS सामग्री से पढ़ें और परीक्षा दें','साक्षरता कक्षाओं के लिए जिला ULLAS केंद्र से संपर्क करें'],
  required_documents_hi = ARRAY['आधार या अन्य पहचान पत्र','जन्म तिथि का प्रमाण','पासपोर्ट साइज फोटो']
WHERE slug = 'sample-adult-education';

UPDATE government_services SET
  title = 'PM POSHAN School Meal Programme',
  summary = 'Sample entry: Free nutritious mid-day meals for children studying in government and government-aided schools under PM POSHAN.',
  who_it_helps = ARRAY['Children in government and aided schools','Families needing school nutrition support'],
  steps = ARRAY['Enroll your child in a government or aided school','Meals are provided free on school days','Raise issues with the School Management Committee','Check state education department portals for related schemes'],
  required_documents = ARRAY['School enrollment','Aadhaar where applicable'],
  official_url = 'https://www.education.gov.in',
  agency = 'Ministry of Education (PM POSHAN)',
  updated_at = now(),
  title_ta = 'பிஎம் போஷன் பள்ளி உணவுத் திட்டம்',
  summary_ta = 'மாதிரி விவரம்: அரசு மற்றும் அரசு உதவிபெறும் பள்ளிகளில் படிக்கும் குழந்தைகளுக்கு இலவச சத்தான மதிய உணவு.',
  who_it_helps_ta = ARRAY['அரசு பள்ளிகளில் படிக்கும் குழந்தைகள்','பள்ளி ஊட்டச்சத்து உதவி தேவைப்படும் குடும்பங்கள்'],
  steps_ta = ARRAY['உங்கள் குழந்தையை அரசு/உதவிபெறும் பள்ளியில் சேர்க்கவும்','பள்ளி நாட்களில் இலவச உணவு வழங்கப்படும்','பிரச்சினைகளை பள்ளி மேலாண்மைக் குழுவிடம் தெரிவிக்கவும்','தொடர்புத் திட்டங்களுக்கு மாநிலக் கல்வித் துறை தளங்களைப் பார்க்கவும்'],
  required_documents_ta = ARRAY['பள்ளிச் சேர்க்கை','பொருந்தினால் ஆதார்'],
  title_hi = 'पीएम पोषण स्कूल भोजन कार्यक्रम',
  summary_hi = 'नमूना जानकारी: सरकारी और सरकारी सहायता प्राप्त स्कूलों में पढ़ने वाले बच्चों को मुफ्त पौष्टिक मध्याह्न भोजन।',
  who_it_helps_hi = ARRAY['सरकारी स्कूलों के बच्चे','स्कूल पोषण सहायता चाहने वाले परिवार'],
  steps_hi = ARRAY['अपने बच्चे को सरकारी/सहायता प्राप्त स्कूल में नामांकित करें','स्कूली दिनों में मुफ्त भोजन मिलता है','समस्याएं स्कूल प्रबंधन समिति से कहें','संबंधित योजनाओं के लिए राज्य शिक्षा विभाग पोर्टल देखें'],
  required_documents_hi = ARRAY['स्कूल नामांकन','लागू हो तो आधार']
WHERE slug = 'sample-school-meal-programs';

UPDATE government_services SET
  title = 'Housing for All (PM Awas Yojana)',
  summary = 'Sample entry: Central government subsidy and support to build or buy a house under Pradhan Mantri Awas Yojana (Urban and Gramin).',
  who_it_helps = ARRAY['EWS/LIG and middle-income families without a pucca house','Rural households under PMAY-G'],
  steps = ARRAY['Check eligibility on the PMAY portal for your city or district','Apply online with Aadhaar and income details','Verification follows by the concerned authority','Track your application and beneficiary status online'],
  required_documents = ARRAY['Aadhaar card','Income details/certificate','Bank account details'],
  official_url = 'https://pmaymis.gov.in',
  agency = 'Ministry of Housing & Urban Affairs',
  updated_at = now(),
  title_ta = 'அனைவருக்கும் வீடு (பிஎம் ஆவாஸ் யோஜனா)',
  summary_ta = 'மாதிரி விவரம்: பிஎம் ஆவாஸ் யோஜனா (நகர்ப்புற மற்றும் கிராமப்புற) கீழ் வீடு கட்ட/வாங்க மத்திய அரசு மானியம்.',
  who_it_helps_ta = ARRAY['கறக்கப்பட்ட வீடு இல்லாத குறைந்த வருமானக் குடும்பங்கள்','PMAY-G கீழ் கிராமக் குடும்பங்கள்'],
  steps_ta = ARRAY['உங்கள் நகரம்/மாவட்டத்திற்கான PMAY தளத்தில் தகுதியைச் சரிபார்க்கவும்','ஆதார் மற்றும் வருமான விவரங்களுடன் ஆன்லைனில் விண்ணப்பிக்கவும்','சம்பந்தப்பட்ட அதிகாரிகளால் சரிபார்ப்பு நடைபெறும்','விண்ணப்ப நிலையை ஆன்லைனில் கண்காணிக்கவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','வருமான விவரம்/சான்றிதழ்','வங்கிக் கணக்கு விவரங்கள்'],
  title_hi = 'सबके लिए आवास (पीएम आवास योजना)',
  summary_hi = 'नमूना जानकारी: पीएम आवास योजना (शहरी और ग्रामीण) के तहत घर बनाने/खरीदने के लिए केंद्र सरकार की सब्सिडी।',
  who_it_helps_hi = ARRAY['पक्का घर न होने वाले EWS/LIG परिवार','PMAY-G के तहत ग्रामीण परिवार'],
  steps_hi = ARRAY['अपने शहर/जिले के PMAY पोर्टल पर पात्रता जांचें','आधार और आय विवरण के साथ ऑनलाइन आवेदन करें','संबंधित प्राधिकरण द्वारा सत्यापन होगा','आवेदन और लाभार्थी स्थिति ऑनलाइन देखें'],
  required_documents_hi = ARRAY['आधार कार्ड','आय विवरण/प्रमाणपत्र','बैंक खाता विवरण']
WHERE slug = 'sample-rental-assistance';

UPDATE government_services SET
  title = 'Free LPG Connection (PM Ujjwala Yojana)',
  summary = 'Sample entry: Free LPG gas connections and subsidy support for women from low-income households under PM Ujjwala Yojana.',
  who_it_helps = ARRAY['Women from BPL/SECC-listed households','Households using traditional cooking fuels'],
  steps = ARRAY['Check eligibility on the PMUY portal (pmuy.gov.in)','Apply online or at any LPG distributor with required documents','Get your connection and first refill support','Book refills and track subsidy via the distributor or app'],
  required_documents = ARRAY['Aadhaar card','Ration card','Bank account in the applicant name','Self-declaration of household status'],
  official_url = 'https://pmuy.gov.in',
  agency = 'Ministry of Petroleum & Natural Gas',
  updated_at = now(),
  title_ta = 'இலவச எல்பிஜி இணைப்பு (பிஎம் உஜ்ஜுவலா யோஜனா)',
  summary_ta = 'மாதிரி விவரம்: குறைந்த வருமானக் குடும்பங்களின் பெண்களுக்கு இலவச எல்பிஜி இணைப்பு மற்றும் மானிய உதவி.',
  who_it_helps_ta = ARRAY['BPL/SECC பட்டியல் குடும்பங்களின் பெண்கள்','பாரம்பரிய சமையல் எரிபொருள் பயன்படுத்தும் குடும்பங்கள்'],
  steps_ta = ARRAY['PMUY தளத்தில் (pmuy.gov.in) தகுதியைச் சரிபார்க்கவும்','ஆன்லைன் அல்லது எந்த எல்பிஜி விநியோகஸ்தரிடமும் ஆவணங்களுடன் விண்ணப்பிக்கவும்','இணைப்பு மற்றும் முதல் சிலிண்டர் உதவி பெறவும்','விநியோகஸ்தர் அல்லது செயலி வழியாக சிலிண்டர் முன்பதிவு மற்றும் மானியத்தைக் கண்காணிக்கவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','ரேஷன் கார்டு','விண்ணப்பதாரர் பெயரில் வங்கிக் கணக்கு','குடும்ப நிலை சுய-அறிவிப்பு'],
  title_hi = 'मुफ्त एलपीजी कनेक्शन (पीएम उज्ज्वला योजना)',
  summary_hi = 'नमूना जानकारी: कम आय वाले परिवारों की महिलाओं को पीएम उज्ज्वला योजना के तहत मुफ्त एलपीजी कनेक्शन और सब्सिडी सहायता।',
  who_it_helps_hi = ARRAY['BPL/SECC सूचीबद्ध परिवारों की महिलाएं','पारंपरिक ईंधन से खाना बनाने वाले परिवार'],
  steps_hi = ARRAY['PMUY पोर्टल (pmuy.gov.in) पर पात्रता जांचें','ऑनलाइन या किसी भी एलपीजी डीलर के पास दस्तावेज़ों के साथ आवेदन करें','कनेक्शन और पहली रिफिल सहायता पाएं','डीलर या ऐप से रिफिल बुक करें और सब्सिडी देखें'],
  required_documents_hi = ARRAY['आधार कार्ड','राशन कार्ड','आवेदक के नाम का बैंक खाता','परिवार की स्थिति का स्वघोषणा पत्र']
WHERE slug = 'sample-utility-help';

UPDATE government_services SET
  title = 'Free Legal Services (NALSA)',
  summary = 'Sample entry: Free legal aid for eligible citizens through National/State Legal Services Authorities, for disputes including rent and property matters.',
  who_it_helps = ARRAY['Women and children','SC/ST communities and persons with disabilities','Those with income below the prescribed limit'],
  steps = ARRAY['Identify your State or District Legal Services Authority','Visit or contact the legal aid clinic','Submit an application with basic details of your dispute','A lawyer is assigned free of cost if eligible'],
  required_documents = ARRAY['ID proof','Income certificate where required','Documents related to your dispute (rent agreement, notices)'],
  official_url = 'https://nalsa.gov.in',
  agency = 'National Legal Services Authority (NALSA)',
  updated_at = now(),
  title_ta = 'இலவச சட்டசேவைகள் (NALSA)',
  summary_ta = 'மாதிரி விவரம்: தேசிய/மாநில சட்ட சேவைகள் அமைப்புகள் வழியாக தகுதியான குடிமக்களுக்கு இலவச சட்ட உதவி; வாடகை, சொத்து பிரச்சினைகள் உட்பட.',
  who_it_helps_ta = ARRAY['பெண்கள் மற்றும் குழந்தைகள்','பட்டியல் இன/பழங்குடியின மக்கள் மற்றும் மாற்றுத்திறனாளிகள்','வருமான வரம்பிற்குக் கீழே உள்ளவர்கள்'],
  steps_ta = ARRAY['உங்கள் மாநில/மாவட்ட சட்ட சேவைகள் அமைப்பை அறியவும்','சட்ட உதவி மையத்தைத் தொடர்பு கொள்ளவும்','பிரச்சினையின் அடிப்படை விவரங்களுடன் விண்ணப்பம் செய்யவும்','தகுதி இருந்தால் வழக்கறிஞர் இலவசமாக நியமிக்கப்படுவார்'],
  required_documents_ta = ARRAY['அடையாளச் சான்று','தேவைப்பட்டால் வருமானச் சான்றிதழ்','பிரச்சினை தொடர்பான ஆவணங்கள் (வாடகை ஒப்பந்தம், நோட்டீஸ்)'],
  title_hi = 'मुफ्त कानूनी सेवाएं (NALSA)',
  summary_hi = 'नमूना जानकारी: राष्ट्रीय/राज्य लोक अधिकार आयोगों के माध्यम से पात्र नागरिकों को मुफ्त कानूनी सहायता; किराया, संपत्ति विवाद शामिल।',
  who_it_helps_hi = ARRAY['महिलाएं और बच्चे','अनुसूचित जाति/जनजाति और दिव्यांग व्यक्ति','निर्धारित आय सीमा से नीचे के लोग'],
  steps_hi = ARRAY['अपने राज्य/जिला लोक अधिकार आयोग की पहचान करें','लीगल एड क्लिनिक से संपर्क करें','विवाद की बुनियादी जानकारी के साथ आवेदन दें','पात्र होने पर वकील मुफ्त नियुक्त होगा'],
  required_documents_hi = ARRAY['पहचान पत्र','जरूरत हो तो आय प्रमाणपत्र','विवाद से जुड़े दस्तावेज़ (किराया अनुबंध, नोटिस)']
WHERE slug = 'sample-tenant-rights';

UPDATE government_services SET
  title = 'MGNREGA Job Card & Rural Employment',
  summary = 'Sample entry: Up to 100 days of guaranteed paid work per rural household per year under MGNREGA, by applying for a job card at the Gram Panchayat.',
  who_it_helps = ARRAY['Adult members of rural households willing to do unskilled manual work'],
  steps = ARRAY['Apply for a job card at your Gram Panchayat with residence proof','Job card is issued after verification','Request work; employment is provided within 15 days where possible','Wages are paid directly to your bank account'],
  required_documents = ARRAY['Aadhaar card','Proof of residence','Bank account details','Passport-size photo'],
  official_url = 'https://nrega.nic.in',
  agency = 'Ministry of Rural Development (MGNREGA)',
  updated_at = now(),
  title_ta = 'மந்திரேகா வேலை அட்டை மற்றும் கிராமத் தொழில்வாய்ப்பு',
  summary_ta = 'மாதிரி விவரம்: MGNREGA கீழ் ஒவ்வொரு கிராமக் குடும்பத்திற்கும் ஆண்டுக்கு 100 நாட்கள் ஊதியத்துடன் கூடிய வேலை உத்தரவாதம்; கிராம பஞ்சாயத்தில் வேலை அட்டை விண்ணப்பம்.',
  who_it_helps_ta = ARRAY['திறனற்ற கைவேலை செய்ய விரும்பும் கிராமக் குடும்ப வயது வந்தோர்'],
  steps_ta = ARRAY['வசிப்பிடச் சான்றுடன் கிராம பஞ்சாயத்தில் வேலை அட்டைக்கு விண்ணப்பிக்கவும்','சரிபார்ப்பின் பிறகு வேலை அட்டை வழங்கப்படும்','வேலை கோரவும்; முடிந்தால் 15 நாட்களுக்குள் வேலை வழங்கப்படும்','கூலி நேரடியாக உங்கள் வங்கிக் கணக்கில் செலுத்தப்படும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','வசிப்பிடச் சான்று','வங்கிக் கணக்கு விவரங்கள்','பாஸ்போர்ட் அளவு புகைப்படம்'],
  title_hi = 'मनरेगा जॉब कार्ड और ग्रामीण रोजगार',
  summary_hi = 'नमूना जानकारी: मनरेगा के तहत प्रत्येक ग्रामीण परिवार को प्रति वर्ष 100 दिनों की वेतनभोगी रोजगार गारंटी; ग्राम पंचायत में जॉब कार्ड के लिए आवेदन।',
  who_it_helps_hi = ARRAY['अकुशल श्रम करने को तैयार ग्रामीण परिवार के वयस्क सदस्य'],
  steps_hi = ARRAY['निवास प्रमाण के साथ ग्राम पंचायत में जॉब कार्ड के लिए आवेदन करें','सत्यापन के बाद जॉब कार्ड जारी होगा','काम की मांग करें; संभव हो तो 15 दिनों में रोजगार दिया जाता है','मजदूरी सीधे आपके बैंक खाते में जाती है'],
  required_documents_hi = ARRAY['आधार कार्ड','निवास का प्रमाण','बैंक खाता विवरण','पासपोर्ट साइज फोटो']
WHERE slug = 'sample-find-job-center';

UPDATE government_services SET
  title = 'Job Search & Career Help (National Career Service)',
  summary = 'Sample entry: The National Career Service portal lists jobs, career counselling, and vocational guidance from government employment exchanges.',
  who_it_helps = ARRAY['Job seekers across India','People registered with employment exchanges'],
  steps = ARRAY['Register on the NCS portal (ncs.gov.in) with your details','Build your profile with education and skills','Search and apply for jobs or visit a nearby employment exchange','Use free career counselling and skill resources'],
  required_documents = ARRAY['Aadhaar card','Education certificates','Resume details'],
  official_url = 'https://ncs.gov.in',
  agency = 'Ministry of Labour & Employment (NCS)',
  updated_at = now(),
  title_ta = 'வேலைவாய்ப்பு தேடல் மற்றும் தொழில் வழிகாட்டல் (National Career Service)',
  summary_ta = 'மாதிரி விவரம்: தேசிய தொழில் சேவை தளத்தில் வேலை விளம்பரங்கள், தொழில் ஆலோசனை, அரசு வேலைவாய்ப்பு அலுவலகங்களின் வழிகாட்டல்.',
  who_it_helps_ta = ARRAY['இந்தியா முழுவதும் வேலை தேடுபவர்கள்','வேலைவாய்ப்பு அலுவலகங்களில் பதிவு செய்தவர்கள்'],
  steps_ta = ARRAY['NCS தளத்தில் (ncs.gov.in) உங்கள் விவரங்களுடன் பதிவு செய்யவும்','கல்வி மற்றும் திறன்களுடன் சுயவிவரம் உருவாக்கவும்','வேலைகளைத் தேடி விண்ணப்பிக்கவும் அல்லது அருகிலுள்ள வேலைவாய்ப்பு அலுவலகத்திற்குச் செல்லவும்','இலவச தொழில் ஆலோசனை மற்றும் திறன் வளங்களைப் பயன்படுத்தவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','கல்விச் சான்றிதழ்கள்','சுயவிவர விவரங்கள்'],
  title_hi = 'नौकरी खोज और करियर सहायता (नेशनल करियर सर्विस)',
  summary_hi = 'नमूना जानकारी: नेशनल करियर सर्विस पोर्टल पर नौकरियां, करियर काउंसलिंग, और सरकारी रोजगार कार्यालयों का मार्गदर्शन।',
  who_it_helps_hi = ARRAY['पूरे भारत में नौकरी खोजने वाले','रोजगार कार्यालयों में रजिस्टर्ड लोग'],
  steps_hi = ARRAY['NCS पोर्टल (ncs.gov.in) पर अपने विवरण से रजिस्टर करें','शिक्षा और कौशल के साथ प्रोफाइल बनाएं','नौकरियां खोजें और आवेदन करें या नजदीकी रोजगार कार्यालय जाएं','मुफ्त करियर काउंसलिंग और कौशल संसाधनों का उपयोग करें'],
  required_documents_hi = ARRAY['आधार कार्ड','शैक्षिक प्रमाणपत्र','रिज्यूमे विवरण']
WHERE slug = 'sample-file-unemployment';

UPDATE government_services SET
  title = 'Free Skill Training (PM Kaushal Vikas Yojana)',
  summary = 'Sample entry: Free short-term skill training and certification for youth under Pradhan Mantri Kaushal Vikas Yojana (PMKVY).',
  who_it_helps = ARRAY['School/college dropouts and unemployed youth','People seeking industry-recognized skill certification'],
  steps = ARRAY['Find an approved training centre on the PMKVY portal','Register with Aadhaar and education details','Complete the training and assessment','Receive a government-recognized certificate with placement support'],
  required_documents = ARRAY['Aadhaar card','Education proof (marksheet/certificate)','Bank account details','Passport-size photos'],
  official_url = 'https://www.pmkvyofficial.org',
  agency = 'Ministry of Skill Development & Entrepreneurship',
  updated_at = now(),
  title_ta = 'இலவச திறன் பயிற்சி (பிஎம் கௌஷல் விகாஸ் யோஜனா)',
  summary_ta = 'மாதிரி விவரம்: பிஎம் கௌஷல் விகாஸ் யோஜனா (PMKVY) கீழ் இளைஞர்களுக்கு இலவச குறுகியகால திறன் பயிற்சி மற்றும் சான்றிதழ்.',
  who_it_helps_ta = ARRAY['பள்ளி/கல்லூரியை இடையில் விட்டவர்கள், வேலையில்லா இளைஞர்கள்','தொழில்துறை அங்கீகாரம் பெற்ற திறன் சான்றிதழ் தேவைப்படுவோர்'],
  steps_ta = ARRAY['PMKVY தளத்தில் அங்கீகரிக்கப்பட்ட பயிற்சி மையத்தைக் கண்டறியவும்','ஆதார் மற்றும் கல்வி விவரங்களுடன் பதிவு செய்யவும்','பயிற்சி மற்றும் மதிப்பீட்டை முடிக்கவும்','அரசு அங்கீகாரம் பெற்ற சான்றிதழ் மூலம் வேலைவாய்ப்பு உதவி பெறவும்'],
  required_documents_ta = ARRAY['ஆதார் அட்டை','கல்விச் சான்று (மதிப்பெண் பட்டியல்/சான்றிதழ்)','வங்கிக் கணக்கு விவரங்கள்','பாஸ்போர்ட் அளவு புகைப்படங்கள்'],
  title_hi = 'मुफ्त स्किल ट्रेनिंग (पीएम कौशल विकास योजना)',
  summary_hi = 'नमूना जानकारी: पीएम कौशल विकास योजना (PMKVY) के तहत युवाओं के लिए मुफ्त अल्पकालिक स्किल ट्रेनिंग और प्रमाणन।',
  who_it_helps_hi = ARRAY['स्कूल/कॉलेज छोड़ चुके और बेरोजगार युवा','उद्योग-मान्य स्किल सर्टिफिकेट चाहने वाले'],
  steps_hi = ARRAY['PMKVY पोर्टल पर मान्यता प्राप्त प्रशिक्षण केंद्र खोजें','आधार और शिक्षा विवरण से रजिस्टर करें','ट्रेनिंग और असेसमेंट पूरा करें','सरकारी मान्यता प्राप्त प्रमाणपत्र पाएं और प्लेसमेंट सहायता लें'],
  required_documents_hi = ARRAY['आधार कार्ड','शिक्षा का प्रमाण (मार्कशीट/प्रमाणपत्र)','बैंक खाता विवरण','पासपोर्ट साइज फोटो']
WHERE slug = 'sample-job-training-programs';