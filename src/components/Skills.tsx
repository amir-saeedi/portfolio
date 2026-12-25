"use client";
import { skillsEn, skillsFa } from "@/data/portfolio";
import {
  Atom,
  Braces,
  Code,
  Container,
  Database,
  FileCode,
  Gauge,
  GitBranch,
  Layers,
  Palette,
  PanelsTopLeft,
  RefreshCw,
  Server,
  Wind,
  Workflow,
} from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
const iconMap: Record<string, React.ElementType> = {
  code: Code,
  braces: Braces,
  "file-code": FileCode,
  atom: Atom,
  layers: Layers,
  workflow: Workflow,
  "refresh-cw": RefreshCw,
  wind: Wind,
  palette: Palette,
  server: Server,
  database: Database,
  "git-branch": GitBranch,
  container: Container,
  "panels-top-left": PanelsTopLeft,
  gauge: Gauge,
};
export function Skills() {
  const { t, lang } = usePortfolio();
  const skills = lang === "fa" ? skillsFa : skillsEn;
  return (
    <Section
      id="skills"
      eyebrow={t.skills.eyebrow}
      title={t.skills.title}
      description={t.skills.description}
    >
      <div className="skills-grid">
        {skills.map((s) => {
          const Icon = iconMap[s.icon] || Code;
          return (
            <div className="skill-card" key={s.name}>
              <div className="skill-icon">
                <Icon size={21} />
              </div>
              <div>
                <h3>{s.name}</h3>
                <span>
                  {s.group} · {lang === "fa" ? "مهارت حرفه‌ای" : s.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
