"use client";
import { educationEn, educationFa } from "@/data/portfolio";
import { Award, GraduationCap } from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
export function Education() {
  const { t, lang } = usePortfolio();
  const education = lang === "fa" ? educationFa : educationEn;
  return (
    <Section
      id="education"
      eyebrow={t.education.eyebrow}
      title={t.education.title}
      description={t.education.description}
    >
      <div className="education-grid">
        {education.map((item) => (
          <article className="education-card" key={item.title}>
            <div className="education-icon">
              {item.kind === "education" ? <GraduationCap /> : <Award />}
            </div>
            <div>
              <span className="period">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
