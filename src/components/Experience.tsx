"use client";
import { experiencesEn, experiencesFa } from "@/data/portfolio";
import { BriefcaseBusiness, Check } from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
export function Experience() {
  const { t, lang } = usePortfolio();
  const experiences = lang === "fa" ? experiencesFa : experiencesEn;
  return (
    <Section
      id="experience"
      eyebrow={t.experience.eyebrow}
      title={t.experience.title}
      description={t.experience.description}
    >
      <div className="timeline">
        {experiences.map((e, i) => (
          <article className="experience-card" key={e.company}>
            <div className="timeline-marker">
              <BriefcaseBusiness size={18} />
            </div>
            <div className="experience-top">
              <div>
                <h3>{e.company}</h3>
                <span className="role-label">
                  {lang === "fa" ? "توسعه‌دهنده فرانت‌اند" : e.role}
                </span>
              </div>
              <span className="period">{e.period}</span>
            </div>
            <p>{e.summary}</p>
            <ul className="detail-list">
              {e.details.map((d) => (
                <li key={d}>
                  <Check size={15} />
                  {d}
                </li>
              ))}
            </ul>
            <div className="tag-row">
              {e.skills.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
