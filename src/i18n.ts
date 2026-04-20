import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../src/locales/en/home.json";
import hi from "../src/locales/hi/home.json";
// import mr from "../src/locales/mr/home.json";
// import tm from "../src/locales/tm/home.json";
// import tg from "../src/locales/tg/home.json";
// import ml from "../src/locales/ml/home.json";
// import be from "../src/locales/be/home.json";
import es from "../src/locales/es/home.json";
import ar from "../src/locales/ar/home.json";
// import ur from "../src/locales/ur/home.json";
import fr from "../src/locales/fr/home.json";
// import cn cnom "../src/locales/cn/home.json";

const resources = {
  en: { translation: en },
  hi: { translation: hi },
  // mr: { translation: mr },
  // tm: { translation: tm },
  // tg: { translation: tg },
  // ml: { translation: ml },
  // be: { translation: be },
  es: { translation: es },
  ar: { translation: ar },
  // ur: { translation: ur },
  fr: { translation: fr },
  // cn: { translation: cn },
};

const rtlLangs = ["ar", "he", "fa", "ur"]; // Arabic, Hebrew, Persian, Urdu

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("lang") ?? "en", // default
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});
console.log("Language now:", i18n.language);

document.documentElement.dir = rtlLangs.includes(
  localStorage.getItem("lang") || "en"
)
  ? "rtl"
  : "ltr";

// 👇 handle RTL dynamically

i18n.on("languageChanged", (lng) => {
  const dir = rtlLangs.includes(lng) ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
});

export default i18n;
