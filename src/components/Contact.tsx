"use client";
import { site } from "@/data/site";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
export function Contact() {
  const { t } = usePortfolio();
  const links = [
    {
      label: t.contact.email,
      value: site.email,
      href: `mailto:${site.email}`,
      icon: Mail,
    },
    {
      label: t.contact.phone,
      value: site.phone,
      href: `tel:${site.phone}`,
      icon: Phone,
    },
    {
      label: t.contact.github,
      value: "github.com/amir-saeedi",
      href: site.github,
      icon: Github,
    },
    {
      label: t.contact.linkedin,
      value: site.linkedinLabel,
      href: site.linkedin,
      icon: Linkedin,
    },
  ];
  return (
    <Section
      id="contact"
      eyebrow={t.contact.eyebrow}
      title={t.contact.title}
      description={t.contact.description}
    >
      <div className="contact-panel">
        <div className="contact-location">
          <MapPin />
          <span>{site.location}</span>
        </div>
        <div className="contact-links">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <span className="contact-icon">
                <l.icon />
              </span>
              <span>
                <small>{l.label}</small>
                <strong>{l.value}</strong>
              </span>
              <ArrowUpRight className="contact-arrow" />
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
