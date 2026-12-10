/* ---------- Languages ---------- */
const T = {
 en:{nav1:"Check something",nav2:"Learn",nav3:"Get help",account:"Create account",
  badge:"Your everyday digital safety companion",title:"Welcome. You’re safer here.",
  sub:"Got a suspicious link, message, file or media? Don’t panic. Check it with ScamShield in seconds, and we’ll guide you through every step.",
  cta1:"Check something now →",cta2:"I think I’ve been scammed",canCheck:"We can check:",
  c1:"Links",c2:"Messages",c3:"QR codes",c4:"Files",c5:"Media",tag:"No jargon. No judgment. No sign-up needed.",
  suTitle:"Create your account",suSub:"Free, and it takes one tap.",google:"Continue with Google",suNote:"You can still check things without an account."},
 hi:{nav1:"कुछ जाँचें",nav2:"सीखें",nav3:"मदद पाएँ",account:"खाता बनाएँ",
  badge:"आपका रोज़ का डिजिटल सुरक्षा साथी",title:"स्वागत है। यहाँ आप ज़्यादा सुरक्षित हैं।",
  sub:"कोई संदिग्ध लिंक, मैसेज, फ़ाइल या मीडिया मिला? घबराइए नहीं। ScamShield से कुछ ही सेकंड में जाँचें, हम हर कदम पर आपका साथ देंगे।",
  cta1:"अभी जाँचें →",cta2:"मुझे लगता है मैं ठगा गया हूँ",canCheck:"हम जाँच सकते हैं:",
  c1:"लिंक",c2:"मैसेज",c3:"QR कोड",c4:"फ़ाइलें",c5:"मीडिया",tag:"कोई मुश्किल शब्द नहीं। कोई जजमेंट नहीं। साइन-अप ज़रूरी नहीं।",
  suTitle:"अपना खाता बनाएँ",suSub:"मुफ़्त, और बस एक टैप में।",google:"Google से जारी रखें",suNote:"खाते के बिना भी आप चीज़ें जाँच सकते हैं।"},
 mr:{nav1:"काही तपासा",nav2:"शिका",nav3:"मदत मिळवा",account:"खाते तयार करा",
  badge:"तुमचा रोजचा डिजिटल सुरक्षा साथी",title:"स्वागत आहे. इथे तुम्ही अधिक सुरक्षित आहात.",
  sub:"संशयास्पद लिंक, मेसेज, फाइल किंवा मीडिया मिळाला? घाबरू नका. ScamShield वर काही सेकंदांत तपासा, आम्ही प्रत्येक टप्प्यावर मार्गदर्शन करू.",
  cta1:"आत्ता तपासा →",cta2:"मला वाटतं माझी फसवणूक झाली आहे",canCheck:"आम्ही तपासू शकतो:",
  c1:"लिंक",c2:"मेसेज",c3:"QR कोड",c4:"फाइल्स",c5:"मीडिया",tag:"अवघड शब्द नाहीत. टीका नाही. साइन-अप आवश्यक नाही.",
  suTitle:"तुमचे खाते तयार करा",suSub:"मोफत, आणि फक्त एका टॅपमध्ये.",google:"Google सह सुरू ठेवा",suNote:"खात्याशिवायही तुम्ही गोष्टी तपासू शकता."},
 bn:{nav1:"কিছু যাচাই করুন",nav2:"শিখুন",nav3:"সাহায্য নিন",account:"অ্যাকাউন্ট তৈরি করুন",
  badge:"আপনার প্রতিদিনের ডিজিটাল সুরক্ষা সঙ্গী",title:"স্বাগতম। এখানে আপনি আরও নিরাপদ।",
  sub:"সন্দেহজনক লিঙ্ক, মেসেজ, ফাইল বা মিডিয়া পেয়েছেন? ঘাবড়াবেন না। ScamShield দিয়ে কয়েক সেকেন্ডে যাচাই করুন, প্রতিটি ধাপে আমরা আপনাকে পথ দেখাব।",
  cta1:"এখনই যাচাই করুন →",cta2:"আমার মনে হয় আমি প্রতারিত হয়েছি",canCheck:"আমরা যাচাই করতে পারি:",
  c1:"লিঙ্ক",c2:"মেসেজ",c3:"QR কোড",c4:"ফাইল",c5:"মিডিয়া",tag:"কোনো কঠিন শব্দ নেই। কোনো বিচার নেই। সাইন-আপ লাগবে না।",
  suTitle:"আপনার অ্যাকাউন্ট তৈরি করুন",suSub:"বিনামূল্যে, আর মাত্র এক ট্যাপে।",google:"Google দিয়ে চালিয়ে যান",suNote:"অ্যাকাউন্ট ছাড়াও আপনি যাচাই করতে পারবেন।"},
 ta:{nav1:"ஏதாவது சரிபார்",nav2:"கற்றுக்கொள்",nav3:"உதவி பெறு",account:"கணக்கை உருவாக்கு",
  badge:"உங்கள் அன்றாட டிஜிட்டல் பாதுகாப்புத் துணை",title:"வரவேற்கிறோம். இங்கே நீங்கள் பாதுகாப்பாக இருக்கிறீர்கள்.",
  sub:"சந்தேகமான இணைப்பு, செய்தி, கோப்பு அல்லது மீடியா வந்ததா? பயப்பட வேண்டாம். ScamShield மூலம் சில விநாடிகளில் சரிபாருங்கள், ஒவ்வொரு படியிலும் நாங்கள் வழிகாட்டுவோம்.",
  cta1:"இப்போதே சரிபார் →",cta2:"நான் ஏமாற்றப்பட்டேன் என்று நினைக்கிறேன்",canCheck:"நாங்கள் சரிபார்க்கக்கூடியவை:",
  c1:"இணைப்புகள்",c2:"செய்திகள்",c3:"QR குறியீடுகள்",c4:"கோப்புகள்",c5:"மீடியா",tag:"கடினமான சொற்கள் இல்லை. தீர்ப்பு இல்லை. பதிவு செய்யத் தேவையில்லை.",
  suTitle:"உங்கள் கணக்கை உருவாக்குங்கள்",suSub:"இலவசம், ஒரே தட்டலில்.",google:"Google மூலம் தொடரவும்",suNote:"கணக்கு இல்லாமலும் நீங்கள் சரிபார்க்கலாம்."},
 te:{nav1:"ఏదైనా తనిఖీ చేయండి",nav2:"నేర్చుకోండి",nav3:"సహాయం పొందండి",account:"ఖాతా సృష్టించండి",
  badge:"మీ రోజువారీ డిజిటల్ భద్రతా తోడు",title:"స్వాగతం. ఇక్కడ మీరు మరింత సురక్షితం.",
  sub:"అనుమానాస్పద లింక్, మెసేజ్, ఫైల్ లేదా మీడియా వచ్చిందా? భయపడకండి. ScamShield తో కొన్ని సెకన్లలో తనిఖీ చేయండి, ప్రతి దశలో మేము మార్గనిర్దేశం చేస్తాం.",
  cta1:"ఇప్పుడే తనిఖీ చేయండి →",cta2:"నేను మోసపోయానని అనిపిస్తోంది",canCheck:"మేము తనిఖీ చేయగలవి:",
  c1:"లింకులు",c2:"మెసేజ్‌లు",c3:"QR కోడ్‌లు",c4:"ఫైళ్లు",c5:"మీడియా",tag:"కఠిన పదాలు లేవు. తీర్పులు లేవు. సైన్-అప్ అవసరం లేదు.",
  suTitle:"మీ ఖాతాను సృష్టించండి",suSub:"ఉచితం, ఒక్క ట్యాప్‌లో.",google:"Google తో కొనసాగండి",suNote:"ఖాతా లేకుండా కూడా మీరు తనిఖీ చేయవచ్చు."},
 gu:{nav1:"કંઈક તપાસો",nav2:"શીખો",nav3:"મદદ મેળવો",account:"ખાતું બનાવો",
  badge:"તમારો રોજિંદો ડિજિટલ સુરક્ષા સાથી",title:"સ્વાગત છે. અહીં તમે વધુ સુરક્ષિત છો.",
  sub:"શંકાસ્પદ લિંક, મેસેજ, ફાઇલ કે મીડિયા મળ્યું? ગભરાશો નહીં. ScamShield સાથે થોડી સેકન્ડમાં તપાસો, દરેક પગલે અમે તમને માર્ગદર્શન આપીશું.",
  cta1:"હમણાં જ તપાસો →",cta2:"મને લાગે છે કે મારી સાથે છેતરપિંડી થઈ છે",canCheck:"અમે તપાસી શકીએ છીએ:",
  c1:"લિંક",c2:"મેસેજ",c3:"QR કોડ",c4:"ફાઇલ",c5:"મીડિયા",tag:"અઘરા શબ્દો નહીં. ટીકા નહીં. સાઇન-અપ જરૂરી નથી.",
  suTitle:"તમારું ખાતું બનાવો",suSub:"મફત, અને માત્ર એક ટેપમાં.",google:"Google સાથે ચાલુ રાખો",suNote:"ખાતા વિના પણ તમે તપાસ કરી શકો છો."},
 kn:{nav1:"ಏನಾದರೂ ಪರಿಶೀಲಿಸಿ",nav2:"ಕಲಿಯಿರಿ",nav3:"ಸಹಾಯ ಪಡೆಯಿರಿ",account:"ಖಾತೆ ರಚಿಸಿ",
  badge:"ನಿಮ್ಮ ದೈನಂದಿನ ಡಿಜಿಟಲ್ ಸುರಕ್ಷತಾ ಸಂಗಾತಿ",title:"ಸ್ವಾಗತ. ಇಲ್ಲಿ ನೀವು ಹೆಚ್ಚು ಸುರಕ್ಷಿತ.",
  sub:"ಸಂಶಯಾಸ್ಪದ ಲಿಂಕ್, ಸಂದೇಶ, ಫೈಲ್ ಅಥವಾ ಮೀಡಿಯಾ ಬಂದಿದೆಯೇ? ಗಾಬರಿಯಾಗಬೇಡಿ. ScamShield ಮೂಲಕ ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ಪ್ರತಿ ಹಂತದಲ್ಲೂ ನಾವು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತೇವೆ.",
  cta1:"ಈಗಲೇ ಪರಿಶೀಲಿಸಿ →",cta2:"ನನಗೆ ಮೋಸವಾಗಿದೆ ಎಂದು ಅನಿಸುತ್ತದೆ",canCheck:"ನಾವು ಪರಿಶೀಲಿಸಬಲ್ಲವು:",
  c1:"ಲಿಂಕ್‌ಗಳು",c2:"ಸಂದೇಶಗಳು",c3:"QR ಕೋಡ್‌ಗಳು",c4:"ಫೈಲ್‌ಗಳು",c5:"ಮೀಡಿಯಾ",tag:"ಕಠಿಣ ಪದಗಳಿಲ್ಲ. ತೀರ್ಪಿಲ್ಲ. ಸೈನ್-ಅಪ್ ಬೇಕಿಲ್ಲ.",
  suTitle:"ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ",suSub:"ಉಚಿತ, ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ.",google:"Google ಮೂಲಕ ಮುಂದುವರಿಸಿ",suNote:"ಖಾತೆ ಇಲ್ಲದೆಯೂ ನೀವು ಪರಿಶೀಲಿಸಬಹುದು."},
 ml:{nav1:"എന്തെങ്കിലും പരിശോധിക്കുക",nav2:"പഠിക്കുക",nav3:"സഹായം നേടുക",account:"അക്കൗണ്ട് ഉണ്ടാക്കുക",
  badge:"നിങ്ങളുടെ ദൈനംദിന ഡിജിറ്റൽ സുരക്ഷാ കൂട്ടാളി",title:"സ്വാഗതം. ഇവിടെ നിങ്ങൾ കൂടുതൽ സുരക്ഷിതരാണ്.",
  sub:"സംശയാസ്പദമായ ലിങ്കോ, സന്ദേശമോ, ഫയലോ, മീഡിയയോ കിട്ടിയോ? പേടിക്കേണ്ട. ScamShield ഉപയോഗിച്ച് സെക്കൻഡുകൾക്കുള്ളിൽ പരിശോധിക്കൂ, ഓരോ ഘട്ടത്തിലും ഞങ്ങൾ വഴികാട്ടും.",
  cta1:"ഇപ്പോൾ തന്നെ പരിശോധിക്കുക →",cta2:"എനിക്ക് തട്ടിപ്പിന് ഇരയായെന്ന് തോന്നുന്നു",canCheck:"ഞങ്ങൾക്ക് പരിശോധിക്കാവുന്നത്:",
  c1:"ലിങ്കുകൾ",c2:"സന്ദേശങ്ങൾ",c3:"QR കോഡുകൾ",c4:"ഫയലുകൾ",c5:"മീഡിയ",tag:"കടുപ്പമുള്ള വാക്കുകളില്ല. വിധിയെഴുത്തില്ല. സൈൻ-അപ്പ് വേണ്ട.",
  suTitle:"നിങ്ങളുടെ അക്കൗണ്ട് ഉണ്ടാക്കൂ",suSub:"സൗജന്യം, ഒരൊറ്റ ടാപ്പിൽ.",google:"Google ഉപയോഗിച്ച് തുടരുക",suNote:"അക്കൗണ്ട് ഇല്ലാതെയും നിങ്ങൾക്ക് പരിശോധിക്കാം."},
 pa:{nav1:"ਕੁਝ ਜਾਂਚੋ",nav2:"ਸਿੱਖੋ",nav3:"ਮਦਦ ਲਓ",account:"ਖਾਤਾ ਬਣਾਓ",
  badge:"ਤੁਹਾਡਾ ਰੋਜ਼ਾਨਾ ਡਿਜੀਟਲ ਸੁਰੱਖਿਆ ਸਾਥੀ",title:"ਜੀ ਆਇਆਂ ਨੂੰ। ਇੱਥੇ ਤੁਸੀਂ ਵਧੇਰੇ ਸੁਰੱਖਿਅਤ ਹੋ।",
  sub:"ਕੋਈ ਸ਼ੱਕੀ ਲਿੰਕ, ਸੁਨੇਹਾ, ਫ਼ਾਈਲ ਜਾਂ ਮੀਡੀਆ ਮਿਲਿਆ? ਘਬਰਾਓ ਨਾ। ScamShield ਨਾਲ ਕੁਝ ਸਕਿੰਟਾਂ ਵਿੱਚ ਜਾਂਚੋ, ਹਰ ਕਦਮ ਤੇ ਅਸੀਂ ਤੁਹਾਡੀ ਅਗਵਾਈ ਕਰਾਂਗੇ।",
  cta1:"ਹੁਣੇ ਜਾਂਚੋ →",cta2:"ਮੈਨੂੰ ਲੱਗਦਾ ਹੈ ਮੇਰੇ ਨਾਲ ਠੱਗੀ ਹੋਈ ਹੈ",canCheck:"ਅਸੀਂ ਜਾਂਚ ਸਕਦੇ ਹਾਂ:",
  c1:"ਲਿੰਕ",c2:"ਸੁਨੇਹੇ",c3:"QR ਕੋਡ",c4:"ਫ਼ਾਈਲਾਂ",c5:"ਮੀਡੀਆ",tag:"ਕੋਈ ਔਖੇ ਸ਼ਬਦ ਨਹੀਂ। ਕੋਈ ਫ਼ੈਸਲਾ ਨਹੀਂ। ਸਾਈਨ-ਅੱਪ ਦੀ ਲੋੜ ਨਹੀਂ।",
  suTitle:"ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ",suSub:"ਮੁਫ਼ਤ, ਅਤੇ ਸਿਰਫ਼ ਇੱਕ ਟੈਪ ਵਿੱਚ।",google:"Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ",suNote:"ਖਾਤੇ ਤੋਂ ਬਿਨਾਂ ਵੀ ਤੁਸੀਂ ਜਾਂਚ ਕਰ ਸਕਦੇ ਹੋ।"}
};
Object.assign(T.en,{login:"Log in",logout:"Log out",loginTitle:"Welcome back",loginSub:"Log in with your Google account.",toLogin:"Already have an account? Log in",toSignup:"New here? Create account"});
Object.assign(T.hi,{login:"लॉग इन",logout:"लॉग आउट",loginTitle:"वापसी पर स्वागत है",loginSub:"अपने Google खाते से लॉग इन करें।",toLogin:"पहले से खाता है? लॉग इन करें",toSignup:"नए हैं? खाता बनाएँ"});
Object.assign(T.mr,{login:"लॉग इन",logout:"लॉग आउट",loginTitle:"पुन्हा स्वागत आहे",loginSub:"तुमच्या Google खात्याने लॉग इन करा.",toLogin:"आधीच खाते आहे? लॉग इन करा",toSignup:"नवीन आहात? खाते तयार करा"});
Object.assign(T.bn,{login:"লগ ইন",logout:"লগ আউট",loginTitle:"আবার স্বাগতম",loginSub:"আপনার Google অ্যাকাউন্ট দিয়ে লগ ইন করুন।",toLogin:"আগে থেকেই অ্যাকাউন্ট আছে? লগ ইন করুন",toSignup:"নতুন? অ্যাকাউন্ট তৈরি করুন"});
Object.assign(T.ta,{login:"உள்நுழை",logout:"வெளியேறு",loginTitle:"மீண்டும் வரவேற்கிறோம்",loginSub:"உங்கள் Google கணக்கு மூலம் உள்நுழையுங்கள்.",toLogin:"ஏற்கனவே கணக்கு உள்ளதா? உள்நுழையுங்கள்",toSignup:"புதியவரா? கணக்கை உருவாக்குங்கள்"});
Object.assign(T.te,{login:"లాగిన్",logout:"లాగ్ అవుట్",loginTitle:"తిరిగి స్వాగతం",loginSub:"మీ Google ఖాతాతో లాగిన్ అవ్వండి.",toLogin:"ఇప్పటికే ఖాతా ఉందా? లాగిన్ అవ్వండి",toSignup:"కొత్తవారా? ఖాతా సృష్టించండి"});
Object.assign(T.gu,{login:"લૉગ ઇન",logout:"લૉગ આઉટ",loginTitle:"ફરી સ્વાગત છે",loginSub:"તમારા Google ખાતાથી લૉગ ઇન કરો.",toLogin:"પહેલેથી ખાતું છે? લૉગ ઇન કરો",toSignup:"નવા છો? ખાતું બનાવો"});
Object.assign(T.kn,{login:"ಲಾಗ್ ಇನ್",logout:"ಲಾಗ್ ಔಟ್",loginTitle:"ಮತ್ತೆ ಸ್ವಾಗತ",loginSub:"ನಿಮ್ಮ Google ಖಾತೆಯಿಂದ ಲಾಗ್ ಇನ್ ಮಾಡಿ.",toLogin:"ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ? ಲಾಗ್ ಇನ್ ಮಾಡಿ",toSignup:"ಹೊಸಬರೇ? ಖಾತೆ ರಚಿಸಿ"});
Object.assign(T.ml,{login:"ലോഗ് ഇൻ",logout:"ലോഗ് ഔട്ട്",loginTitle:"വീണ്ടും സ്വാഗതം",loginSub:"നിങ്ങളുടെ Google അക്കൗണ്ട് ഉപയോഗിച്ച് ലോഗ് ഇൻ ചെയ്യുക.",toLogin:"ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ? ലോഗ് ഇൻ ചെയ്യുക",toSignup:"പുതിയതാണോ? അക്കൗണ്ട് ഉണ്ടാക്കുക"});
Object.assign(T.pa,{login:"ਲਾਗ ਇਨ",logout:"ਲਾਗ ਆਊਟ",loginTitle:"ਵਾਪਸੀ ਤੇ ਸੁਆਗਤ ਹੈ",loginSub:"ਆਪਣੇ Google ਖਾਤੇ ਨਾਲ ਲਾਗ ਇਨ ਕਰੋ।",toLogin:"ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ? ਲਾਗ ਇਨ ਕਰੋ",toSignup:"ਨਵੇਂ ਹੋ? ਖਾਤਾ ਬਣਾਓ"});
Object.assign(T.en,{home:"Home"});Object.assign(T.hi,{home:"होम"});Object.assign(T.mr,{home:"मुख्यपृष्ठ"});Object.assign(T.bn,{home:"হোম"});Object.assign(T.ta,{home:"முகப்பு"});Object.assign(T.te,{home:"హోమ్"});Object.assign(T.gu,{home:"હોમ"});Object.assign(T.kn,{home:"ಮುಖಪುಟ"});Object.assign(T.ml,{home:"ഹോം"});Object.assign(T.pa,{home:"ਹੋਮ"});
function setLang(l){
 document.documentElement.lang=l;
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=T[l][e.dataset.i]||T.en[e.dataset.i]);
 document.getElementById("langSel").value=l;
 try{localStorage.setItem("lang",l)}catch(e){}
}
document.getElementById("langSel").addEventListener("change",e=>setLang(e.target.value));
try{const s=localStorage.getItem("lang");if(s&&T[s])setLang(s)}catch(e){}

/* ---------- Create account / Log in popup ---------- */
const dlg=document.getElementById("signup");
const msg=document.getElementById("msg");
function setMode(m){
 const set=(id,k)=>{document.getElementById(id).dataset.i=k};
 set("suTitle",m==="login"?"loginTitle":"suTitle");
 set("suSub",m==="login"?"loginSub":"suSub");
 set("switchMode",m==="login"?"toSignup":"toLogin");
 mode=m; msg.textContent="";
 setLang(document.getElementById("langSel").value);
}
let mode="signup";
function openPopup(m){setMode(m);dlg.showModal()}
document.getElementById("openSignup").onclick=()=>openPopup("signup");
document.getElementById("openLogin").onclick=()=>openPopup("login");
document.getElementById("switchMode").onclick=()=>setMode(mode==="login"?"signup":"login");
document.getElementById("closeSignup").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

/* ---------- ScamShield Supabase connection ---------- */
const SUPABASE_URL="https://abwhnnjjcwqjrqlufhpm.supabase.co";
const SUPABASE_ANON_KEY="sb_publishable_u7NqATZQH2ZEzQZ-DGUSBg_aqnChDCL";
let sb=null;
let currentUser=null;

if(window.supabase && window.supabase.createClient){
 sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY,{
  auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}
 });
}
async function ensureProfile(user){
 if(!sb||!user)return;
 const metadata=user.user_metadata||{};
 const displayName=metadata.full_name||metadata.name||user.email||"ScamShield user";
 const avatarUrl=metadata.avatar_url||metadata.picture||null;
 const {error}=await sb.from("profiles").upsert({
  id:user.id,display_name:displayName,avatar_url:avatarUrl,updated_at:new Date().toISOString()
 },{onConflict:"id"});
 if(error)console.warn("ScamShield profile sync failed:",error.message);
}
// Always return OAuth users to the deployed GitHub Pages app.
 // This prevents localhost:3000 from being used as the callback when testing locally.
const SCAMSHIELD_PRODUCTION_URL="https://shivamfr17.github.io/hackathonnew/";
async function signInWithGoogle(){
 if(!sb){msg.textContent="The security connection could not load. Please refresh and try again.";return}
 msg.textContent="Opening secure Google sign-in…";
 try{
  const {error}=await sb.auth.signInWithOAuth({
   provider:"google",
   options:{redirectTo:SCAMSHIELD_PRODUCTION_URL}
  });
  if(error)msg.textContent=error.message;
 }catch(e){msg.textContent="Sign-in could not start. Please try again."}
}
document.getElementById("googleBtn").addEventListener("click",signInWithGoogle);

/* ---------- Show who is logged in ---------- */
function showUser(session){
 const u=session&&session.user;
 currentUser=u||null;
 document.getElementById("authBtns").hidden=!!u;
 document.getElementById("userBox").hidden=!u;
 if(u){
  
  document.getElementById("userName").textContent=(u.user_metadata&&(u.user_metadata.full_name||u.user_metadata.name))||u.email||"";
  if(dlg.open)dlg.close();
  setTimeout(()=>{ensureProfile(u).catch(e=>console.warn("ScamShield account sync failed:",e))},0);
 }else{
  
  
 }
}
document.getElementById("continueGuest").addEventListener("click",()=>{
 document.getElementById("authBtns").hidden=true;document.getElementById("userBox").hidden=false;
 document.getElementById("userName").textContent="Guest mode";dlg.close();
});
document.getElementById("logoutBtn").addEventListener("click",async()=>{
 if(sb){const {error}=await sb.auth.signOut();if(error)msg.textContent=error.message}
 else{document.getElementById("userBox").hidden=true;document.getElementById("authBtns").hidden=false;}
});
if(sb){
 sb.auth.getSession().then(({data})=>showUser(data.session));
 sb.auth.onAuthStateChange((_e,session)=>showUser(session));
}

;

/*PURE_START*/
const BRANDS={sbi:["sbi.co.in","onlinesbi.sbi"],hdfc:["hdfcbank.com"],icici:["icicibank.com"],axis:["axisbank.com"],paytm:["paytm.com"],phonepe:["phonepe.com"],google:["google.com","google.co.in"],amazon:["amazon.in","amazon.com"],flipkart:["flipkart.com"],irctc:["irctc.co.in"],uidai:["uidai.gov.in"],incometax:["incometax.gov.in"],microsoft:["microsoft.com"],apple:["apple.com"],netflix:["netflix.com"],whatsapp:["whatsapp.com"],instagram:["instagram.com"],facebook:["facebook.com"]};
const SHORT=["bit.ly","tinyurl.com","t.co","goo.gl","is.gd","cutt.ly","rb.gy","shorturl.at","tiny.cc","ow.ly"];
function level(score){return score>=45?"bad":score>=20?"care":"safe"}
function analyzeUrl(raw){
 raw=(raw||"").trim();
 const out={score:0,reasons:[]};
 const add=(p,t)=>{out.score+=p;out.reasons.push(t)};
 let u;
 try{u=new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)?raw:"http://"+raw);if(!u.hostname.includes("."))throw 0}
 catch(e){add(30,"This does not look like a normal website link.");return out}
 const host=u.hostname.toLowerCase();
 if(u.protocol!=="https:")add(15,"The link is not secure (no HTTPS).");
 if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host))add(35,"It uses a number address instead of a website name.");
 if(host.includes("xn--"))add(35,"It uses look-alike letters to copy another website.");
 if(u.username||/^[a-z]+:\/\/[^\/]*@/i.test(raw))add(30,"It has an @ sign, which can hide the real website.");
 if(SHORT.includes(host))add(20,"It is a shortened link, so the real website is hidden.");
 if(/\.(xyz|top|click|link|buzz|icu|cfd|sbs|rest|zip|mov|tk|ml|ga|cf|gq|monster|cyou)$/.test(host))add(20,"It ends with an address type that scammers often use.");
 if(host.split(".").length>4)add(15,"The address has too many parts.");
 if((host.match(/-/g)||[]).length>=2)add(10,"The address has many dashes.");
 if(/(login|verify|update|secure|kyc|otp|reward|prize|claim|refund|suspend|unlock|bonus)/.test(host+u.pathname.toLowerCase()))add(15,"It uses words like login, verify or KYC to push you to act.");
 for(const b in BRANDS){
  if(host.includes(b)&&!BRANDS[b].some(d=>host===d||host.endsWith("."+d))){add(40,"It uses the name “"+b+"” but is not the official website.");break}
 }
 if(/\.apk$/i.test(u.pathname))add(40,"It downloads an APK app file.");
 out.score=Math.min(out.score,100);
 return out;
}
const MSG_RULES=[
 [/(urgent|immediately|right now|within \d+ ?(hours?|hrs?|minutes?|mins?)|last chance|expires? today|final notice|act now|today only)/i,20,"It rushes you to act fast."],
 [/(blocked|suspended|deactivated|legal action|arrest|police|court|penalty|disconnected|\bfir\b)/i,20,"It threatens you with a problem."],
 [/(\botp\b|upi pin|\bpin\b|\bcvv\b|password|card number|aadhaar|pan (card|number)|anydesk|teamviewer|screen ?share)/i,30,"It asks for private details or remote access."],
 [/(you (have )?won|winner|lottery|lucky draw|prize|cashback|free gift|loan approved|pre-?approved|refund)/i,20,"It promises money or a prize."],
 [/(\bkyc\b|update your (account|pan|aadhaar))/i,20,"It asks you to update KYC, a very common scam."],
 [/(part[- ]time job|work from home|earn (rs\.?|₹)? ?\d|per day|like and (subscribe|follow))/i,15,"It looks like a too-good-to-be-true job offer."],
 [/(digital arrest|\bcbi\b|narcotics|customs|parcel (is )?(seized|held)|money laundering)/i,30,"It looks like a ‘digital arrest’ or fake officer scam."],
 [/(scan|enter).{0,40}\bpin\b.{0,40}(receive|get|credit)/i,30,"You never need a PIN to receive money."],
 [/\.apk\b|install (this )?app/i,30,"It asks you to install an app file."]
];
function analyzeMessage(text){
 const out={score:0,reasons:[]};
 for(const [re,p,t] of MSG_RULES){if(re.test(text)){out.score+=p;out.reasons.push(t)}}
 const urls=text.match(/(https?:\/\/[^\s]+|www\.[^\s]+|\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|in|xyz|top|click|link|co|net|org|app|me)\/[^\s]*|\b(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy)\/[^\s]*)/gi)||[];
 let worst=0;
 urls.slice(0,3).forEach(u=>{
  const a=analyzeUrl(u.replace(/[.,;)]+$/,""));
  if(a.score>worst)worst=a.score;
  a.reasons.forEach(r=>out.reasons.push("Link “"+u.slice(0,40)+"”: "+r));
 });
 out.score=Math.min(100,out.score+Math.round(worst*0.8));
 return out;
}
const FREE=["gmail.com","yahoo.com","yahoo.in","outlook.com","hotmail.com","rediffmail.com","proton.me","protonmail.com"];
function analyzeEmail(from,body){
 const out=analyzeMessage(body||"");
 const add=(p,t)=>{out.score=Math.min(100,out.score+p);out.reasons.push(t)};
 const m=(from||"").toLowerCase().match(/@([a-z0-9.-]+\.[a-z]{2,})/);
 if(m){
  const dom=m[1],a=analyzeUrl("https://"+dom);
  a.reasons.forEach(r=>out.reasons.push("Sender address: "+r));
  out.score=Math.min(100,out.score+a.score);
  if(FREE.includes(dom)&&/(bank|support|customer care|official|account team|\bhr\b|helpdesk|\bkyc\b)/i.test((body||"")+" "+from))add(25,"It says it is from a company or bank but uses a free email address ("+dom+").");
 }else if(from)add(10,"The sender address does not look right.");
 if(/dear (customer|user|sir|madam|valued|account holder)/i.test(body||""))add(10,"It does not use your name.");
 if(/(invoice|payment (receipt|slip|advice)|remittance|purchase order)/i.test(body||"")&&/(attach|download|open the file)/i.test(body||""))add(15,"An unexpected invoice or attachment is a common trick.");
 return out;
}
/*PURE_END*/
const $=id=>document.getElementById(id);
const resBox=$("result");
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
const ADV={safe:"We found no warning signs. Still, only go ahead if you were expecting it.",care:"Some things look wrong. Do not enter details or pay. Ask someone you trust first.",bad:"Do not tap, reply or pay. Delete it. If you already did, see “I think I’ve been scammed” below."};
const TITLE={safe:"Looks safe",care:"Be careful",bad:"Likely a scam"};
function list(items){const ul=el("ul");items.forEach(t=>ul.append(el("li",null,t)));return ul}
function show(o){
 finishScanProgress();
 const lv=o.lv||level(o.score||0);

 const box=el("div","res "+lv);
 const h=el("h3");h.append(el("span","dot"),document.createTextNode(o.title||TITLE[lv]));box.append(h);
 if(typeof o.score==="number"){
  const m=el("div","meter"),i=el("i");i.style.width=Math.max(6,o.score)+"%";m.append(i);
  box.append(m,el("p","fine","Risk score: "+o.score+" out of 100"));
 }
 if(o.ai){
  box.append(el("p","gemini-result-label","Gemini 3.8 Flash analysis"));
  if(o.ai.summary)box.append(el("p",null,o.ai.summary));
  if(o.ai.reasons&&o.ai.reasons.length)box.append(list(o.ai.reasons));
  if(typeof o.localScore==="number")box.append(el("p","fine","Additional local rule-check score: "+o.localScore+"/100"));
 }
 if(o.reasons&&o.reasons.length){
  if(o.ai)box.append(el("p","adv","Additional local warning signs"));
  box.append(list(o.reasons));
 }else if(o.empty)box.append(el("p",null,o.empty));
 if(o.preview)box.append(o.preview);
 box.append(el("p","adv",o.advice||ADV[lv]));
 if(o.tips){box.append(el("p","adv","How to check it yourself:"),list(o.tips))}
 (o.links||[]).forEach(l=>{const p=el("p","fine"),a=el("a",null,l[0]);a.href=l[1];a.target="_blank";a.rel="noopener";p.append(a);box.append(p)});
 if(o.note)box.append(el("p","fine",o.note));
 resBox.replaceChildren(box);
 box.scrollIntoView({behavior:"smooth",block:"nearest"});
}

// Gemini AI bridge. The API key stays in Supabase Edge Function Secrets, never in this public page.
const GEMINI_MEDIA_MIME = new Set([
 "image/jpeg","image/png","image/webp",
 "audio/mpeg","audio/mp3","audio/wav","audio/ogg","audio/flac",
 "video/mp4","video/webm","application/pdf","text/plain"
]);
function geminiBase64(buffer){
 const bytes=new Uint8Array(buffer);let binary="";
 for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
 return btoa(binary);
}
function addNote(o,text){
 o.note=[o.note,text].filter(Boolean).join(" ");
 return o;
}
let scanProgressStartedAt=0;
let scanProgressTimer=null;
let scanProgressCard=null;
function updateScanProgress(phase,heading,subtitle){
 if(!scanProgressCard)return;
 scanProgressCard.dataset.phase=phase;
 const title=scanProgressCard.querySelector(".gemini-loading-title");
 const sub=scanProgressCard.querySelector(".gemini-loading-sub");
 const elapsed=scanProgressCard.querySelector(".scan-elapsed");
 if(title&&heading)title.textContent=heading;
 if(sub&&subtitle)sub.textContent=subtitle;
 const order={local:0,gemini:1};
 const active=order[phase]??1;
 scanProgressCard.querySelectorAll("[data-scan-step]").forEach((step,i)=>{
  step.classList.toggle("is-current",i===active);
  step.classList.toggle("is-done",i<active);
 });
 if(elapsed)elapsed.textContent="Elapsed: "+Math.floor((Date.now()-scanProgressStartedAt)/1000)+"s";
}
function startScanProgress(scanner,file=null){
 finishScanProgress();
 scanProgressStartedAt=Date.now();
 const names={url:"website link",message:"message",email:"email",screenshot:"screenshot",qr:"QR code",file:"file or media"};
 const card=el("div","gemini-mini-window");
 const header=el("div","gemini-mini-header");
 const brand=el("div","gemini-mini-brand");
 const logo=el("span","gemini-mini-logo");
 logo.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="geminiMiniGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4285f4"/><stop offset=".48" stop-color="#9b72cb"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><path fill="url(#geminiMiniGradient)" d="M20 2.5c2.5 9.4 5.6 12.5 17.5 17.5C25.6 25 22.5 28.1 20 37.5 17.5 28.1 14.4 25 2.5 20 14.4 15 17.5 11.9 20 2.5Z"/><path fill="#72a5f8" d="M33.3 2.8c.9 3.2 2 4.3 6 6-4 1.7-5.1 2.8-6 6-.9-3.2-2-4.3-6-6 4-1.7 5.1-2.8 6-6Z"/></svg>';
 const brandText=el("div","gemini-mini-brand-text");
 brandText.append(el("strong","gemini-mini-name","Gemini"),el("span","gemini-mini-version","3.8 Flash"));
 brand.append(logo,brandText);
 const live=el("span","scan-live-pill","WORKING");
 header.append(brand,live);
 const body=el("div","gemini-mini-body");
 const row=el("div","gemini-loading-row");
 const spinner=el("span","gemini-spinner");spinner.setAttribute("aria-hidden","true");
 const copy=el("div","gemini-loading-copy");
 copy.append(el("h3","gemini-loading-title","Starting your "+(names[scanner]||"content")+" scan"));
 copy.append(el("p","gemini-loading-sub","Preparing the scanner…"));
 row.append(spinner,copy);
 body.append(row);
 const track=el("div","scan-progress-track");track.append(el("i"));body.append(track);
 const steps=el("div","scan-stage-list");
 [["local","Local check"],["gemini","Gemini AI"]].forEach(([key,label])=>{
  const item=el("span",null,label);item.dataset.scanStep=key;steps.append(item);
 });
 body.append(steps);
 if(file&&file.name)body.append(el("p","gemini-loading-file","File: "+file.name));
 const elapsed=el("p","gemini-loading-file scan-elapsed","Elapsed: 0s");body.append(elapsed);
 card.append(header,body);
 card.setAttribute("role","status");card.setAttribute("aria-live","polite");
 resBox.replaceChildren(card);scanProgressCard=card;
 updateScanProgress("local","Starting your "+(names[scanner]||"content")+" scan","Checking your input for common warning signs…");
 card.scrollIntoView({behavior:"smooth",block:"nearest"});
 scanProgressTimer=setInterval(()=>{
  if(elapsed)elapsed.textContent="Elapsed: "+Math.floor((Date.now()-scanProgressStartedAt)/1000)+"s";
 },500);
}
function showGeminiLoading(scanner,base={},file=null){
 if(!scanProgressCard)startScanProgress(scanner,file);
 if(file&&file.name&&!scanProgressCard.querySelector(".gemini-loading-file:not(.scan-elapsed)")){
  scanProgressCard.querySelector(".gemini-mini-body").append(el("p","gemini-loading-file","File: "+file.name));
 }
 if(base.preview&&!scanProgressCard.contains(base.preview))scanProgressCard.querySelector(".gemini-mini-body").append(base.preview);
 const isImage=!!(file&&file.type&&file.type.startsWith("image/"));
 const isVideo=!!(file&&file.type&&file.type.startsWith("video/"));
 const isAudio=!!(file&&file.type&&file.type.startsWith("audio/"));
 const heading=isImage?"Gemini is scanning your image":
  isVideo?"Gemini is reviewing your video":
  isAudio?"Gemini is reviewing your audio":
  scanner==="screenshot"?"Gemini is reading and checking your screenshot":
  scanner==="qr"?"Gemini is checking the QR code":
  scanner==="url"?"Gemini is checking this website link":
  scanner==="email"?"Gemini is reviewing this email":
  scanner==="message"?"Gemini is analysing this message":"Gemini is checking your content";
 scanProgressCard.querySelector(".gemini-mini-version").textContent="3.8 Flash";
 scanProgressCard.querySelector(".scan-live-pill").textContent="LIVE ANALYSIS";
 updateScanProgress("gemini",heading,"Connecting to Gemini and preparing the analysis…");
}
function finishScanProgress(){
 if(scanProgressTimer){clearInterval(scanProgressTimer);scanProgressTimer=null}
 scanProgressCard=null;
}
async function runGeminiScan(base,scanner,options={},file=null){
 showGeminiLoading(scanner,base,file);
 const ruleLevel=base.lv||level(typeof base.score==="number"?base.score:0);
 const ruleScore=typeof base.score==="number"?Math.max(0,Math.min(100,Math.round(base.score))):null;
 const result=await addGeminiAnalysis(base,scanner,options);
 result.ruleClassification=ruleLevel==="bad"?"SUSPICIOUS":ruleLevel==="care"?"CAUTION":"SAFE";
 result.ruleScore=ruleScore;
 result.ruleTitle=String(base.title||"");
 result.geminiClassification=result.ai?(result.ai.risk_level==="bad"?"SUSPICIOUS":result.ai.risk_level==="care"?"CAUTION":"SAFE"):null;
 result.geminiScore=result.ai&&typeof result.ai.risk_score==="number"?Math.max(0,Math.min(100,Math.round(result.ai.risk_score))):null;
 show(result);
 return result;
}
async function addGeminiAnalysis(base,scanner,{content="",file=null}={}){
 const result={...base,reasons:[...(base.reasons||[])]};
 if(!sb)return addNote(result,"Gemini AI is unavailable because the Supabase connection is not ready.");
 let session=null;
 try{
  const auth=await sb.auth.getSession();
  session=auth.data&&auth.data.session;
 }catch(e){}
 if(!session||!session.access_token){
  return addNote(result,"Gemini AI requires Google sign-in. This result uses ScamShield's local checks only.");
 }
 const body={
  scanner,
  content:String(content||"").slice(0,16000),
  language:({en:"English",hi:"Hindi",mr:"Marathi",bn:"Bengali",ta:"Tamil",te:"Telugu",gu:"Gujarati",kn:"Kannada",ml:"Malayalam",pa:"Punjabi"})[$("langSel")?.value]||"English"
 };
 if(file){
  const mime=(file.type||"").toLowerCase();
  if(!GEMINI_MEDIA_MIME.has(mime)){
   return addNote(result,"Gemini could not read this file type. The local file-name/type checks are shown instead.");
  }
  if(file.size>8*1024*1024){
   return addNote(result,"This file is larger than the 8 MB Gemini upload limit. The local checks are shown instead.");
  }
  try{
   body.media={mimeType:mime,data:geminiBase64(await file.arrayBuffer())};
  }catch(e){
   return addNote(result,"The file could not be prepared for Gemini. The local checks are shown instead.");
  }
 }
 try{
  updateScanProgress("gemini","Gemini is analysing your content","Reviewing suspicious patterns, sender claims and payment requests…");
  const {data,error}=await sb.functions.invoke("scamshield-gemini",{body});
  if(error){
   let message=error.message||"Gemini request failed.";
   try{
    const response=error.context;
    if(response&&typeof response.clone==="function"){
     const payload=await response.clone().json();
     if(payload&&payload.error)message=payload.error;
    }
   }catch(e){}
   return addNote(result,"Gemini AI was not available: "+message);
  }
  const ai=data&&data.analysis;
  if(!ai||!["safe","care","bad"].includes(ai.risk_level)||typeof ai.risk_score!=="number"){
   return addNote(result,"Gemini returned an incomplete result. The local checks are shown instead.");
  }
  result.localScore=typeof base.score==="number"?base.score:null;
  result.score=Math.max(0,Math.min(100,Math.round(ai.risk_score)));
  result.lv=ai.risk_level;
  result.title=ai.title||"Gemini AI review";
  result.ai=ai;
  result.advice=ai.advice||"Verify through the organisation's official app or phone number.";
  result.tips=Array.isArray(ai.tips)?ai.tips:[];
  result.note=[
   ai.limitations||"",
   "Gemini AI can make mistakes and cannot guarantee safety. Your submitted content is sent to Google for analysis. Do not submit passwords, OTPs, UPI PINs, Aadhaar/PAN numbers or full card/account details."
  ].filter(Boolean).join(" ");
  return result;
 }catch(e){
  return addNote(result,"Gemini AI could not connect. The local checks are shown instead.");
 }
}

const need=t=>show({lv:"care",title:"Nothing to check yet",advice:t,skipHistory:true});

/* QR */
async function readQR(file){
 if(!window.jsQR){try{await loadScript("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js")}catch(e){throw new Error("QR decoder could not load. Check your internet connection and try again.")}}
 return new Promise((res,rej)=>{
 const img=new Image();
 img.onload=()=>{
  const k=Math.min(1,1000/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  const x=c.getContext("2d");x.drawImage(img,0,0,c.width,c.height);
  const d=x.getImageData(0,0,c.width,c.height);
  const r=window.jsQR?jsQR(d.data,d.width,d.height):null;
  URL.revokeObjectURL(img.src);res(r?r.data:null);
 };
 img.onerror=()=>rej(new Error("image"));
 img.src=URL.createObjectURL(file);
})}
function checkQRText(data){
 const shown="The QR code contains: "+data.slice(0,120)+(data.length>120?"…":"");
 if(/^upi:\/\//i.test(data)){
  const q=new URLSearchParams(data.split("?")[1]||"");
  const r=[shown,"This is a payment request. Paying sends money out of your account."];
  if(q.get("pa"))r.push("Pays to: "+q.get("pa"));
  if(q.get("am"))r.push("Amount asked: ₹"+q.get("am"));
  return {score:q.get("am")?50:25,reasons:r,advice:"Pay only if you meant to pay this person or shop. A QR code never needs your PIN to send you money."};
 }
 const a=/^(https?:\/\/|www\.)/i.test(data)?analyzeUrl(data):analyzeMessage(data);
 a.reasons.unshift(shown);
 return a;
}

/* File */
async function checkFile(f){
 const name=f.name.toLowerCase(),ext=name.includes(".")?name.split(".").pop():"";
 const o={score:0,reasons:[],links:[]};
 const add=(p,t)=>{o.score+=p;o.reasons.push(t)};
 if(/\.(pdf|jpe?g|png|docx?|xlsx?|txt|mp4|mp3)\.(exe|apk|scr|bat|cmd|js|vbs|jar|msi|lnk|zip|rar)$/.test(name))add(50,"The name has two endings. This is a trick to hide what the file really is.");
 if(["exe","apk","scr","bat","cmd","vbs","jar","msi","lnk","com","ps1","js","iso","dmg","pkg"].includes(ext))add(50,"This type of file runs a program on your device.");
 if(ext==="apk")add(20,"Banks and government offices never send APK files in chats.");
 if(["docm","xlsm","pptm"].includes(ext))add(35,"This document can hide macros (small programs).");
 if(["zip","rar","7z","tar","gz"].includes(ext))add(15,"Archive files can hide other files inside.");
 const mb=(f.size/1048576).toFixed(1);
 o.empty="File type: "+(ext?"."+ext:"unknown")+", size: "+mb+" MB. Its name and type look normal.";
 o.note="We did not inspect the file contents for malware. This is a filename/type screening plus fingerprint, not an antivirus scan.";
 if(f.size<=100*1048576&&window.crypto&&crypto.subtle){
  const h=await crypto.subtle.digest("SHA-256",await f.arrayBuffer());
  const hex=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,"0")).join("");
  o.reasons.push("SHA-256 fingerprint calculated for this file.");
  o.links.push(["Look this file up on VirusTotal","https://www.virustotal.com/gui/file/"+hex]);
  o.note+=" The link below checks it against many antivirus tools (it only knows files others have already uploaded).";
 }
 return o;
}

/* Media */
async function checkMedia(f){
 const o={lv:"care",title:"Needs a human check",reasons:[],links:[],
  advice:"We cannot prove if this is real or fake. Look closely, and confirm with the sender by calling them on their usual number.",
  tips:["Faces: look at the eyes, teeth, ears and hands. Odd blinking or blur around the face are warning signs.",
   "Voice: if a ‘family member’ calls asking for money, hang up and call them back yourself.",
   "Source: ask who sent it first, and find a second place that shows the same thing."],
  note:"Spotting AI-made photos, videos or voices for sure needs a trained AI model. This basic check only looks at simple clues."};
 const url=URL.createObjectURL(f);
 if(f.type.startsWith("image/")){
  const img=el("img");img.src=url;img.alt="Your photo";o.preview=img;
  await new Promise(r=>{const t=new Image();t.onload=()=>{if(Math.max(t.width,t.height)<600)o.reasons.push("The image is small and low quality, which can hide edits.");r()};t.onerror=r;t.src=url});
  if(/jpe?g/.test(f.type)){
   const b=new Uint8Array(await f.slice(0,65536).arrayBuffer());
   let has=false;for(let i=0;i<b.length-4;i++){if(b[i]===69&&b[i+1]===120&&b[i+2]===105&&b[i+3]===102){has=true;break}}
   o.reasons.push(has?"Camera details are stored in this photo. Real photos usually have them, but they can be copied.":"No camera details are stored in this photo. This is common after sharing on WhatsApp, so it proves nothing.");
  }
  o.links.push(["Search where this image appeared (Google Lens)","https://lens.google.com/"],["Search by image on TinEye","https://tineye.com/"]);
 }else if(f.type.startsWith("video/")){const v=el("video");v.src=url;v.controls=true;o.preview=v}
 else if(f.type.startsWith("audio/")){const a=el("audio");a.src=url;a.controls=true;o.preview=a}
 else{o.reasons.push("This does not look like a photo, video or voice file.")}
 if(/(midjourney|dall-?e|gemini|firefly|generated|deepfake|stable[-_ ]?diffusion|\bai\b)/i.test(f.name))o.reasons.push("The file name hints that it was made by AI.");
 return o;
}

/* Screenshot (reads the text on the device, then checks it like a message) */
function loadScript(src){return new Promise((res,rej)=>{
 if(window.Tesseract)return res();
 const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=()=>rej(new Error("load"));document.head.append(s);
})}
async function checkShot(f){
 const st=$("shotStatus");
 try{
  st.textContent="Loading the text reader… the first time can take a minute.";
  await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js");
  const r=await Tesseract.recognize(f,"eng",{logger:m=>{if(m.status==="recognizing text")st.textContent="Reading text… "+Math.round(m.progress*100)+"%"}});
  st.textContent="";
  const text=(r.data.text||"").trim();
  if(text.length<10)return {lv:"care",title:"Could not read the text",advice:"Try a clearer, closer screenshot, or paste the words into the Message Scanner.",note:"The reader works best with English text."};
  const a=analyzeMessage(text);
  a.reasons.unshift("Text we read: "+text.replace(/\s+/g," ").slice(0,160)+(text.length>160?"…":""));
  a.note="The reader can make mistakes, so check that the words above match your screenshot. It works best with English text.";
  return a;
 }catch(e){
  st.textContent="";
  return {lv:"care",title:"Could not read this screenshot",advice:"Paste the words into the Message Scanner instead.",note:"The text reader needs an internet connection to load."};
 }
}

/* Buttons */
const EX={link:"http://sbi-kyc-update.xyz/login",message:"URGENT: Your SBI account will be blocked today. Update KYC now: http://bit.ly/sbi-kyc-update and share the OTP you receive.",
 from:"care@sbi-support.xyz",email:"Dear customer, your account is suspended. Verify your KYC immediately: http://bit.ly/sbi-verify"};
document.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{
 const k=b.dataset.ex;
 if(k==="email"){$("in-from").value=EX.from;$("in-email").value=EX.email}
 else $("in-"+k).value=EX[k];
});
let scanInProgress=false;
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=async()=>{
 if(scanInProgress)return;
 const k=b.dataset.go;
 const required={
  link:()=>!!$("in-link").value.trim(),
  message:()=>!!$("in-message").value.trim(),
  email:()=>!!($("in-email").value.trim()||$("in-from").value.trim()),
  shot:()=>$("in-shot").files.length>0,
  qr:()=>$("in-qr").files.length>0,
  file:()=>$("in-file").files.length>0
 };
 if(required[k]&&!required[k]()){
  const messages={link:"Paste a link first.",message:"Paste a message first.",email:"Paste the email first.",shot:"Add a screenshot first.",qr:"Add a photo of the QR code first.",file:"Add a file first."};
  return need(messages[k]||"Add something to scan first.");
 }
 scanInProgress=true;
 const buttons=[...document.querySelectorAll("[data-go]")];
 buttons.forEach(button=>{
  button.dataset.idleLabel=button.dataset.idleLabel||"Check with Gemini";
  button.disabled=true;
  const label=button.querySelector(".gemini-button-label");
  if(button===b){
   if(label)label.textContent="Scanning…";
   else button.textContent="Scanning…";
   button.setAttribute("aria-busy","true");
  }
 });
 const selectedFile=k==="shot"?$("in-shot").files[0]:k==="qr"?$("in-qr").files[0]:k==="file"?$("in-file").files[0]:null;
 startScanProgress(k,selectedFile);
 // Give the browser two paint frames so the loading panel appears before OCR,
 // QR decoding, hashing or any other scanner work begins.
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 try{
  updateScanProgress("local","Running local safety checks","Checking the input for common warning signs…");
  if(k==="link"){
   const v=$("in-link").value.trim();const a=analyzeUrl(v);a.empty="No warning signs matched the rules in this link.";a.note="Local link checks do not open the website, follow redirects or query a live phishing database.";await runGeminiScan(a,"url",{content:"URL to review: "+v});
  }else if(k==="message"){
   const v=$("in-message").value.trim();const a=analyzeMessage(v);a.empty="No warning signs matched the rules in this message.";a.note="Verify unexpected requests through a trusted channel.";await runGeminiScan(a,"message",{content:v});
  }else if(k==="email"){
   const body=$("in-email").value.trim(),from=$("in-from").value.trim();const a=analyzeEmail(from,body);a.empty="No warning signs matched the rules in this email.";a.note="The sender's identity and email headers are not independently verified. Do not open unexpected attachments.";await runGeminiScan(a,"email",{content:"From: "+from+"\nEmail body:\n"+body});
  }else if(k==="shot"){
   const f=selectedFile;
   updateScanProgress("local","Reading screenshot with OCR","Extracting text from the screenshot before the safety review…");
   const a=await checkShot(f);
   const extracted=(a.reasons||[]).find(x=>String(x).startsWith("Text we read:"))||"";
   await runGeminiScan(a,"screenshot",{content:extracted,file:f},f);
  }else if(k==="qr"){
   const f=selectedFile;
   updateScanProgress("local","Reading the QR code","Decoding the QR image without opening its destination…");
   const data=await readQR(f);
   if(!data){show({lv:"care",title:"No QR code found",advice:"Try a clearer, closer photo of just the QR code."});return}await runGeminiScan(checkQRText(data),"qr",{content:"Decoded QR content: "+data,file:f},f);
  }else{
   const f=selectedFile;
   updateScanProgress("local","Inspecting your file","Checking file details and preparing its preview…");
   const a=/^(image|video|audio)\//.test(f.type)?await checkMedia(f):await checkFile(f);
   const meta="File name: "+f.name+"\nMIME type: "+(f.type||"unknown")+"\nSize: "+f.size+" bytes.";
   await runGeminiScan(a,"file",{content:meta,file:f},f);
  }
 }catch(e){
  show({lv:"care",title:"Could not check this",advice:"Something went wrong. Try again or use a different file."});
 }finally{
  finishScanProgress();
  scanInProgress=false;
  buttons.forEach(button=>{
   button.disabled=false;
   const label=button.querySelector(".gemini-button-label");
   if(label)label.textContent=button.dataset.idleLabel||"Check with Gemini";
   else button.textContent=button.dataset.idleLabel||button.textContent;
   button.removeAttribute("aria-busy");
  });
 }
});

/* Pages: scanner list or one scanner (#url, #message, #email, #screenshot, #qr, #file) */
const SC={
 url:{p:"link",t:"URL Scanner",d:"Check suspicious website links."},
 message:{p:"message",t:"Message Scanner",d:"Analyse SMS and WhatsApp messages."},
 email:{p:"email",t:"Email Scanner",d:"Identify phishing emails."},
 screenshot:{p:"shot",t:"Screenshot Scanner",d:"Upload screenshots of suspicious messages."},
 qr:{p:"qr",t:"QR Scanner",d:"Analyse QR codes without opening their destinations."},
 file:{p:"file",t:"File & Media Scanner",d:"Check files, photos, videos and voice notes."}
};
const TOOL_SECTIONS=["check","help","learn"];
let pageTransitionTimer=null;
let pageTransitionSequence=0;
function route(){
 const token=++pageTransitionSequence;
 if(pageTransitionTimer!==null)clearTimeout(pageTransitionTimer);

 const h=location.hash.slice(1)||"home",sc=SC[h];
 const loader=$("pageLoadingOverlay");
 const loadingLabel=$("pageLoadingLabel");
 if(loader){
  const names={home:"Loading home",check:"Opening scanners",learn:"Loading safety lessons",help:"Opening safety help"};
  loadingLabel.textContent=sc?"Opening "+sc.t:(names[h]||"Preparing your page…");
  loader.hidden=false;
  loader.setAttribute("aria-hidden","false");
  loader.classList.remove("is-leaving");
 }

 const renderPage=()=>{
  if(token!==pageTransitionSequence)return;
  document.body.classList.remove("nav-open");
  const menuToggle=$("navMenuToggle");if(menuToggle)menuToggle.setAttribute("aria-expanded","false");
  const isToolPage=!!sc||TOOL_SECTIONS.includes(h);
  document.body.classList.toggle("home-screen",h==="home");

  // Treat each main tool section as its own page: only the selected view is visible.
  $("view-home").hidden=isToolPage;
  $("view-tools").hidden=!isToolPage;
  resBox.replaceChildren();

  TOOL_SECTIONS.forEach(id=>{
   const section=$(id);
   if(section)section.hidden=!!sc||id!==h;
  });
  $("scanner").hidden=!sc;

  if(sc){
   $("scTitle").textContent=sc.t;
   $("scDesc").textContent=sc.d;
   ["link","message","email","shot","qr","file"].forEach(p=>$("p-"+p).hidden=(p!==sc.p));
  }
  window.scrollTo({top:0,left:0,behavior:"instant"});

  if(loader){
   loader.classList.add("is-leaving");
   pageTransitionTimer=window.setTimeout(()=>{
    if(token!==pageTransitionSequence)return;
    loader.hidden=true;
    loader.setAttribute("aria-hidden","true");
    loader.classList.remove("is-leaving");
    pageTransitionTimer=null;
   },180);
  }
 };

 if(loader){
  pageTransitionTimer=window.setTimeout(renderPage,500);
 }else{
  renderPage();
 }
}
const navMenuToggle=$("navMenuToggle");
if(navMenuToggle){
 navMenuToggle.addEventListener("click",()=>{
  const open=document.body.classList.toggle("nav-open");
  navMenuToggle.setAttribute("aria-expanded",String(open));
 });
 $("mainNavLinks").querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  document.body.classList.remove("nav-open");
  navMenuToggle.setAttribute("aria-expanded","false");
 }));
}
window.addEventListener("hashchange",route);

/* I've been scammed */
const STEPS={
 money:["Call your bank right now and ask them to block the card, UPI or account.","Call 1930 (national cyber crime helpline) and report the payment. The first hours matter most.","File a complaint at cybercrime.gov.in with the payment details and screenshots.","Do not send more money to ‘get it back’. That is a second scam."],
 otp:["Call your bank now and tell them you shared your OTP or PIN.","Change your UPI PIN, net banking password and card PIN.","Check your account for payments you did not make. If you find any, call 1930.","Remember: banks and police never ask for your OTP or PIN."],
 link:["Do not enter any more details on that page. Close it.","If you typed a password, change it on the real website, and anywhere else you use the same one.","Turn on 2-step verification for your email and bank apps.","If you typed card or bank details, call your bank and 1930."],
 app:["Switch off mobile data and Wi-Fi, or turn on airplane mode.","Uninstall the app or delete the file. Do not open it again.","From a different, safe device, change your passwords.","Call your bank to check for payments, then report at cybercrime.gov.in."],
 hacked:["From a safe device, reset your password and log out of all devices.","Turn on 2-step verification.","Tell your friends not to trust messages from your account.","Report it to the app (Instagram, WhatsApp, Google) and at cybercrime.gov.in."]
};
document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{
 document.querySelectorAll("[data-w]").forEach(t=>t.classList.toggle("on",t===b));
 $("steps").replaceChildren(...STEPS[b.dataset.w].map(t=>el("li",null,t)));
});
document.querySelector('[data-w="money"]').click();

$("submitQuiz").addEventListener("click",()=>{let score=0,answered=0;["q1","q2","q3"].forEach(q=>{const v=document.querySelector('input[name="'+q+'"]:checked');if(v){answered++;score+=Number(v.value)}});$("quizResult").textContent=answered<3?"Answer all 3 questions to see your score.":"You scored "+score+"/3. "+(score===3?"Excellent — you chose the safer action each time.":"Review the safety rules above and try again.")});

route();

;

(function setupGeminiHelpChat(){
 const launcher=document.getElementById("geminiHelpLauncher");
 const panel=document.getElementById("geminiHelpPanel");
 const closeButton=document.getElementById("geminiChatClose");
 const messagesHost=document.getElementById("geminiChatMessages");
 const form=document.getElementById("geminiChatForm");
 const input=document.getElementById("geminiChatInput");
 const sendButton=document.getElementById("geminiChatSend");
 const status=document.getElementById("geminiChatStatus");
 if(!launcher||!panel||!form)return;

 let conversation=[];
 let sending=false;

 function addMessage(role,text,kind){
  const row=document.createElement("div");
  row.className="gemini-chat-row "+(role==="user"?"user":"assistant")+(kind?" "+kind:"");
  const author=document.createElement("span");
  author.className="gemini-chat-author";
  author.textContent=role==="user"?"You":"Gemini";
  const bubble=document.createElement("div");
  bubble.className="gemini-chat-bubble";
  bubble.textContent=text;
  row.append(author,bubble);
  messagesHost.append(row);
  messagesHost.scrollTop=messagesHost.scrollHeight;
  return row;
 }

 addMessage("model","Hi! I'm Gemini. Ask me anything about ScamShield, online safety or how to handle a suspicious message.");

 function openChat(){
  panel.hidden=false;
  panel.setAttribute("aria-hidden","false");
  launcher.setAttribute("aria-expanded","true");
  input.focus();
 }
 function closeChat(){
  panel.hidden=true;
  panel.setAttribute("aria-hidden","true");
  launcher.setAttribute("aria-expanded","false");
  launcher.focus();
 }
 launcher.addEventListener("click",()=>panel.hidden?openChat():closeChat());
 closeButton.addEventListener("click",closeChat);

 async function sendMessage(event){
  event.preventDefault();
  if(sending)return;
  const message=input.value.trim();
  if(!message)return;
  if(typeof sb==="undefined"||!sb||!currentUser){
   addMessage("model","Please sign in with Google using the account button at the top of the page to chat with Gemini.");
   status.textContent="Sign-in is required for protected Gemini access.";
   return;
  }

  conversation.push({role:"user",text:message});
  if(conversation.length>10)conversation=conversation.slice(-10);
  addMessage("user",message);
  input.value="";
  status.textContent="";
  sending=true;sendButton.disabled=true;input.disabled=true;
  const typing=addMessage("model","Gemini is thinking…","typing");
  try{
   const languageMap={en:"English",hi:"Hindi",mr:"Marathi",bn:"Bengali",ta:"Tamil",te:"Telugu",gu:"Gujarati",kn:"Kannada",ml:"Malayalam",pa:"Punjabi"};
   const language=languageMap[document.getElementById("langSel")?.value]||"English";
   const {data,error}=await sb.functions.invoke("scamshield-gemini",{
    body:{action:"chat",messages:conversation,language}
   });
   typing.remove();
   if(error){
    let message=error.message||"Gemini request failed.";
    try{
     const response=error.context;
     if(response&&typeof response.clone==="function"){
      const payload=await response.clone().json();
      if(payload&&payload.error)message=payload.error;
     }
    }catch(e){}
    throw new Error(message);
   }
   const reply=data&&typeof data.reply==="string"?data.reply.trim():"";
   if(!reply)throw new Error("Gemini returned an empty answer. Please try again.");
   conversation.push({role:"model",text:reply});
   if(conversation.length>10)conversation=conversation.slice(-10);
   addMessage("model",reply);
  }catch(error){
   typing.remove();
   conversation.pop();
   addMessage("model","I couldn't connect to Gemini: "+(error.message||"Please try again."));
   status.textContent=/429|quota|rate limit|RESOURCE_EXHAUSTED/i.test(error.message||"")?"Google Gemini API quota/rate limit reached. Check the linked project in Google AI Studio.":"Check your connection and try again.";
  }finally{
   sending=false;sendButton.disabled=false;input.disabled=false;input.focus();
  }
 }
 form.addEventListener("submit",sendMessage);
 input.addEventListener("keydown",event=>{
  if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();form.requestSubmit()}
 });
})();
