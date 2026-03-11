"use client";
import { createContext, useState, useEffect, ReactNode } from "react";
import enTranslations from "../translations/en.json";
import itTranslations from "../translations/it.json";
import { useSession } from "next-auth/react";
import { getUserLanguage } from "@/utils/apiHelper/user_session";

type TranslationsType = typeof enTranslations;

type LanguageContextType = {
  language: string;
  changeLanguage: (lang: string) => void;
  translations: TranslationsType;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  changeLanguage: () => {},
  translations: enTranslations,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { data: session } = useSession();
  const [language, setLanguage] = useState("it");

  useEffect(() => {
    const fetchLanguage = async () => {
      const lang = await getUserLanguage(session);
      setLanguage(lang);
    };
    if (session) {
      fetchLanguage();
    }
  }, [session]);

  const changeLanguage = (lang: string) => setLanguage(lang);

  const translations = language === "en" ? enTranslations : itTranslations;

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, translations }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
