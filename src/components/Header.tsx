"use client";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { usePortfolio } from "./PortfolioProvider";
const ids = [
  // "about",
  "experience",
  "projects",
  "skills",
  "education",
  // "testimonials",
  "contact",
] as const;
export function Header() {
  const { lang, t, theme, toggleTheme, setLang } = usePortfolio();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <img
              className="max-w-20 object-cover "
              src="/images/logo/logo.png"
              alt="Portrait placeholder for Amir Saeedi"
            />
          </span>
          <span>
            AMIR SAEEDI<small>FRONTEND DEVELOPER</small>
          </span>
        </a>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {ids.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            aria-label="Switch language"
            onClick={() => setLang(lang === "fa" ? "en" : "fa")}
          >
            <span>{lang === "fa" ? "EN" : "fa"}</span>
          </button>
          <button
            className="icon-button"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="icon-button mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
