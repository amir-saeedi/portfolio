"use client";
import { projectsEn, projectsFa } from "@/data/portfolio";
import { motion } from "framer-motion";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
const gradients = [
  "project-map",
  "project-patronet",
  "project-isoogh",
  "project-personal",
];
export function Projects() {
  const { t, lang } = usePortfolio();
  const projects = lang === "fa" ? projectsFa : projectsEn;
  return (
    <Section
      id="projects"
      eyebrow={t.projects.eyebrow}
      title={t.projects.title}
      description={t.projects.description}
    >
      <div className="project-grid">
        {projects.map((p, i) => (
          <a key={p.id} href={p.href} target="_blank">
            <motion.article
              whileHover={{ y: -7 }}
              transition={{ duration: 0.22 }}
              className="project-card"
              key={p.id}
            >
              <div className={`project-art ${gradients[i % gradients.length]}`}>
                <span className="project-index">0{i + 1}</span>
                <img
                  alt="project"
                  src={p.image}
                  className="object-cover w-full h-full object-top "
                />
              </div>
              <div className="project-body">
                <div className="project-meta">
                  <span>{p.category}</span>
                  {p.requiresVpn && (
                    <span className="vpn-badge">
                      <ShieldAlert size={13} />
                      {t.projects.vpn}
                    </span>
                  )}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tag-row">
                  {p.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={p.href}
                  target={p.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  {t.projects.visit}
                  <ExternalLink size={15} />
                </a>
              </div>
            </motion.article>
          </a>
        ))}
      </div>
    </Section>
  );
}
