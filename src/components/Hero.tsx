"use client";
import { site } from "@/data/site";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
export function Hero() {
  const { t, lang } = usePortfolio();
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-content"
        >
          <div className="status-pill">
            <span className="status-dot" />
            {t.hero.available}
          </div>
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1>
            {t.hero.headline
              .split(" ")
              .slice(0, lang === "fa" ? 3 : 3)
              .join(" ")}{" "}
            <span className="gradient-text">
              {t.hero.headline
                .split(" ")
                .slice(lang === "fa" ? 3 : 3)
                .join(" ")}
            </span>
          </h1>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              {t.hero.cta}
              {lang === "fa" ? (
                <ArrowUpLeft size={17} />
              ) : (
                <ArrowUpRight size={17} />
              )}
            </a>
            <a className="button button-ghost" href={site.resume} download>
              <Download size={17} />
              {t.hero.resume}
            </a>
          </div>
          <div className="social-row">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <Mail />
            </a>
            <a href={`tel:${site.phone}`} aria-label="Phone">
              <Phone />
            </a>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="visual-glow" />
        <div className="portrait-frame">
          <img
            src="/images/profile/profile.webp"
            alt="Portrait placeholder for Amir Saeedi"
          />
        </div>
        <div className="floating-card card-code">
          <span className="mini-dot" /> React · Next.js · TypeScript
        </div>
        <div className="floating-card card-years">
          <Sparkles size={16} />
          <strong>5+</strong>
          <span>Years of experience</span>
        </div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </motion.div>
      <a href="#about" className="scroll-cue">
        <ArrowDown size={16} />
        <span>{lang === "fa" ? "بیشتر ببینید" : "Scroll to explore"}</span>
      </a>
    </section>
  );
}
