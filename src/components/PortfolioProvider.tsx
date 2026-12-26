"use client";
import en from "@/messages/en.json";
import fa from "@/messages/fa.json";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Lang = "fa" | "en";
type Theme = "dark" | "light";
type direction = "rtl" | "ltr";
type Messages = typeof fa;
type ContextValue = {
  lang: Lang;
  theme: Theme;
  dir: direction;
  t: Messages;
  setLang: (v: Lang) => void;
  toggleTheme: () => void;
};
const Context = createContext<ContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fa");
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio-lang");
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedLang === "fa" || savedLang === "en") setLangState(savedLang);
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-lang", lang);
    localStorage.setItem("portfolio-theme", theme);
  }, [lang, theme]);
  const setLang = (v: Lang) => setLangState(v);
  const toggleTheme = () => setTheme((v) => (v === "dark" ? "light" : "dark"));
  const value = useMemo(
    () => ({
      lang,
      theme,
      dir: (lang === "fa" ? "rtl" : "ltr") as direction,
      t: (lang === "fa" ? fa : en) as Messages,
      setLang,
      toggleTheme,
    }),
    [lang, theme],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function usePortfolio() {
  const value = useContext(Context);
  if (!value)
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  return value;
}
