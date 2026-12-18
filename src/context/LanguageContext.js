"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { apiPost } from "@/lib/apiClient";

export const SITE_LANGUAGES = [
  { code: "en", label: "English", nativeLabel: "English", ttsLang: "en-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", ttsLang: "hi-IN" },
  { code: "mr", label: "Marathi", nativeLabel: "मराठी", ttsLang: "mr-IN" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", ttsLang: "ta-IN" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", ttsLang: "te-IN" },
  { code: "bn", label: "Bengali", nativeLabel: "বাংলা", ttsLang: "bn-IN" },
  { code: "gu", label: "Gujarati", nativeLabel: "ગુજરાતી", ttsLang: "gu-IN" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", ttsLang: "kn-IN" },
  { code: "ml", label: "Malayalam", nativeLabel: "മലയാളം", ttsLang: "ml-IN" },
  { code: "pa", label: "Punjabi", nativeLabel: "ਪੰਜਾਬੀ", ttsLang: "pa-IN" },
];

const STATIC_DICTIONARY = {
  hi: {
    "Dashboard": "डैशबोर्ड",
    "Interactive Map of India": "भारत का मानचित्र",
    "Rankings": "रैंकिंग",
    "Constitution & Rights": "संविधान और अधिकार",
    "Political Leaders": "राजनीतिक नेतृत्व",
    "Current Ruling Party": "वर्तमान सत्तारूढ़ दल",
    "Party Manifestos": "दलीय घोषणापत्र",
    "Compare Political Parties": "राजनीतिक दलों की तुलना",
    "Post-Independence History": "स्वतंत्रता के बाद का इतिहास",
    "AQI Monitor": "एक्यूआई मॉनिटर",
    "FAQ": "सामान्य प्रश्न",
    "Profile": "प्रोफ़ाइल",
    "Logout": "लॉगआउट",
    "Login": "लॉगिन",
    "Register": "पंजीकरण",
    "Verified Sources": "सत्यापित स्रोत",
    "Welcome back": "वापसी पर स्वागत है",
    "National Civic Intelligence Dashboard": "राष्ट्रीय नागरिक खुफिया डैशबोर्ड",
    "Explore India's development, governance, economy and public life through verified data.": "सत्यापित डेटा के माध्यम से भारत के विकास, शासन, अर्थव्यवस्था और जनजीवन को समझें।",
    "India's GDP (Nominal)": "भारत का जीडीपी (नाममात्र)",
    "Population": "जनसंख्या",
    "Literacy Rate": "साक्षरता दर",
    "Inflation (CPI)": "मुद्रास्फीति (CPI)",
    "India's GDP Trend (Nominal)": "भारत का जीडीपी रुझान (नाममात्र)",
    "Sector-wise GDP Contribution": "क्षेत्र-वार जीडीपी योगदान",
    "National Development Goals": "राष्ट्रीय विकास लक्ष्य",
    "Civic Highlights": "प्रमुख नागरिक अपडेट",
    "Quick Access": "त्वरित पहुँच",
    "Explore India Map": "भारत मानचित्र देखें",
    "Monitor Live AQI": "लाइव एक्यूआई देखें",
    "Ask Civic Sense": "सिविक सेंस से पूछें",
    "Services": "सेवा क्षेत्र",
    "Industry": "उद्योग",
    "Agriculture": "कृषि",
    "View All": "सभी देखें",
    "View Full Breakdown": "पूरा विवरण देखें",
    "Previous": "पिछला",
    "Next": "अगला",
    "Listen": "सुनें",
    "Stop": "रोकें",
    "Bookmark": "बुकमार्क",
    "Bookmarked": "बुकमार्क सहेजा गया",
    "Resume Bookmark": "बुकमार्क पर जाएं",
    "Language": "भाषा",
  },
  mr: {
    "Dashboard": "डॅशबोर्ड",
    "Interactive Map of India": "भारताचा नकाशा",
    "Rankings": "क्रमवारी",
    "Constitution & Rights": "संविधान व हक्क",
    "Political Leaders": "राजकीय नेते",
    "Current Ruling Party": "सध्याचा सत्ताधारी पक्ष",
    "Party Manifestos": "पक्ष जाहीरनामे",
    "Compare Political Parties": "राजकीय पक्षांची तुलना",
    "Post-Independence History": "स्वातंत्र्योत्तर इतिहास",
    "AQI Monitor": "हवा गुणवत्ता निर्देशांक",
    "FAQ": "नेहमीचे प्रश्न",
    "Profile": "प्रोफाइल",
    "Logout": "लॉगआउट",
    "Verified Sources": "सत्यापित स्रोत",
    "Welcome back": "पुन्हा स्वागत आहे",
    "National Civic Intelligence Dashboard": "राष्ट्रीय नागरी माहिती डॅशबोर्ड",
    "Previous": "मागील",
    "Next": "पुढील",
    "Listen": "ऐका",
    "Stop": "थांबवा",
    "Bookmark": "बुकमार्क",
    "Bookmarked": "बुकमार्क जतन केले",
  },
  ta: {
    "Dashboard": "முகப்பு பலகை",
    "Interactive Map of India": "இந்திய வரைபடம்",
    "Constitution & Rights": "அரசியலமைப்பு மற்றும் உரிமைகள்",
    "Political Leaders": "அரசியல் தலைவர்கள்",
    "Party Manifestos": "கட்சி தேர்தல் அறிக்கைகள்",
    "AQI Monitor": "காற்றுத் தரக் கண்காணிப்பு",
    "Previous": "முந்தைய",
    "Next": "அடுத்த",
    "Listen": "கேட்கவும்",
    "Stop": "நிறுத்து",
    "Bookmark": "புக்மார்க்",
    "Bookmarked": "புக்மார்க் சேமிக்கப்பட்டது",
  },
  bn: {
    "Dashboard": "ড্যাশবোর্ড",
    "Interactive Map of India": "ভারতের মানচিত্র",
    "Constitution & Rights": "সংবিধান ও অধিকার",
    "Political Leaders": "রাজনৈতিক নেতৃত্ব",
    "Party Manifestos": "দলীয় ইস্তেহার",
    "AQI Monitor": "বায়ু মান সূচক",
    "Previous": "পূর্ববর্তী",
    "Next": "পরবর্তী",
    "Listen": "শুনুন",
    "Stop": "থামুন",
    "Bookmark": "বুকমার্ক",
    "Bookmarked": "বুকমার্ক সংরক্ষিত",
  },
  te: {
    "Dashboard": "డ్యాష్‌బోర్డ్",
    "Constitution & Rights": "రాజ్యాంగం మరియు హక్కులు",
    "Party Manifestos": "పార్టీ మేనిఫెస్టోలు",
    "Previous": "మునుపటి",
    "Next": "తదుపరి",
    "Listen": "వినండి",
    "Stop": "ఆపండి",
  },
  gu: {
    "Dashboard": "ડેશબોર્ડ",
    "Constitution & Rights": "બંધારણ અને અધિકારો",
    "Party Manifestos": "પક્ષના ઢંઢેરા",
    "Previous": "પાછળ",
    "Next": "આગળ",
    "Listen": "સાંભળો",
    "Stop": "રોકો",
  },
};

const STORAGE_KEY = "civiq_site_language_v1";
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SITE_LANGUAGES.some((l) => l.code === saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {}
  }, []);

  const setLanguage = useCallback((nextCode) => {
    const valid = SITE_LANGUAGES.some((l) => l.code === nextCode) ? nextCode : "en";
    setLangState(valid);
    try {
      window.localStorage.setItem(STORAGE_KEY, valid);
      document.documentElement.lang = valid;
    } catch {}
  }, []);

  const activeLanguageMeta = useMemo(
    () => SITE_LANGUAGES.find((l) => l.code === lang) || SITE_LANGUAGES[0],
    [lang]
  );

  const t = useCallback(
    (text) => {
      if (!text || lang === "en") return text;
      return STATIC_DICTIONARY[lang]?.[text] || text;
    },
    [lang]
  );

  const translateDynamic = useCallback(async (text, targetCode = lang) => {
    if (!text || !targetCode || targetCode === "en") return text;
    try {
      const res = await apiPost("/i18n/translate", { text, targetLang: targetCode }, { auth: false, timeoutMs: 7000 });
      return res?.translatedText || text;
    } catch {
      return text;
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLanguage,
      languages: SITE_LANGUAGES,
      activeLanguageMeta,
      t,
      translateDynamic,
    }),
    [lang, setLanguage, activeLanguageMeta, t, translateDynamic]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: "en",
      setLanguage: () => {},
      languages: SITE_LANGUAGES,
      activeLanguageMeta: SITE_LANGUAGES[0],
      t: (s) => s,
      translateDynamic: async (s) => s,
    };
  }
  return ctx;
}
