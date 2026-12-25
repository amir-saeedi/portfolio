"use client";
import { Code2, Layers3, Rocket } from "lucide-react";
import { Section } from "./Section";
import { usePortfolio } from "./PortfolioProvider";
export function About(){const {t}=usePortfolio(); const icons=[Code2,Layers3,Rocket]; return <Section id="about" eyebrow={t.about.label} title={t.about.title}><div className="about-grid"><p className="about-copy">{t.about.body}</p><div className="stat-grid">{t.about.stats.map((s,i)=>{const Icon=icons[i];return <div className="stat-card" key={s}><Icon/><strong>{s}</strong></div>})}</div></div></Section>}
