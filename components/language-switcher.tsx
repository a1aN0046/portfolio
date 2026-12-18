"use client";

import { ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "./language-provider";
import { languageOptions, type Language } from "@/data/translations";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <label className="picker">
      <Globe size={17} />
      {language.toUpperCase()}
      <ChevronDown size={13} />
      <select
        aria-label="Language"
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
      >
        {languageOptions.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
