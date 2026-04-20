interface lang {
  code: LanguageCode;
  label: string;
}

export const languagesNav: lang[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
  { code: "cn", label: "中文 / 普通话" },
];

export const languages: lang[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
  { code: "ur", label: "سمجھ گیا " },
  { code: "cn", label: "中文 / 普通话" },
  { code: "mr", label: "मराठी" },
  { code: "tm", label: "தமிழ்" },
  { code: "tg", label: "తెలుగు" },
  { code: "ml", label: "മലയാളം" },
  { code: "be", label: "বাংলা" },
];

export const currencies = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "INR", symbol: "₹" },
  { code: "GBP", symbol: "£" },
];

export const regionLangs: Record<
  string,
  { name: string; languages: LanguageCode[] }
> = {
  IN: {
    name: "India",
    languages: ["en", "hi", "mr", "tm", "tg", "ml", "be"],
  },
  US: { name: "United States", languages: ["en"] },
  UK: { name: "United Kingdom", languages: ["en"] },
  CA: { name: "Canada", languages: ["en", "fr"] },
  AU: { name: "Australia", languages: ["en"] },
  NZ: { name: "New Zealand", languages: ["en"] },
  AE: { name: "United Arab Emirates", languages: ["ar", "en"] },
  SA: { name: "Saudi Arabia", languages: ["ar", "en"] },
  EG: { name: "Egypt", languages: ["ar", "en"] },
  FR: { name: "France", languages: ["fr", "en"] },
  ES: { name: "Spain", languages: ["es", "en"] },
  IT: { name: "Italy", languages: ["en"] },
  CN: { name: "China", languages: ["cn", "en"] },
};

export type LanguageCode =
  | "en"
  | "hi"
  | "es"
  | "fr"
  | "ar"
  | "ur"
  | "cn"
  | "mr"
  | "tm"
  | "tg"
  | "ml"
  | "be";
