"use client";
import { testimonialsEn, testimonialsFa } from "@/data/portfolio";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useRef } from "react";
import { usePortfolio } from "./PortfolioProvider";
import { Section } from "./Section";
export function Testimonials() {
  const { t, lang } = usePortfolio();
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) =>
    ref.current?.scrollBy({
      left: dir * (ref.current.clientWidth * 0.78),
      behavior: "smooth",
    });
  const testimonials = lang === "fa" ? testimonialsFa : testimonialsEn;
  return (
    <Section
      id="testimonials"
      eyebrow={t.testimonials.eyebrow}
      title={t.testimonials.title}
      description={t.testimonials.description}
    >
      <div className="slider-controls">
        <button onClick={() => scroll(-1)} aria-label="Previous testimonials">
          <ChevronLeft />
        </button>
        <button onClick={() => scroll(1)} aria-label="Next testimonials">
          <ChevronRight />
        </button>
      </div>
      <div className="testimonial-track" ref={ref}>
        {testimonials.map((item, i) => (
          <article className="testimonial-card" key={i}>
            <Quote className="quote-icon" />
            <p>
              {lang === "fa"
                ? "متن نظر مشتری پس از تأیید در این قسمت قرار می‌گیرد."
                : item.quote}
            </p>
            <div className="reviewer">
              <div className="company-icon">{item.company.slice(0, 1)}</div>
              <div>
                <strong>
                  {lang === "fa" ? "نام مشتری / همکار" : item.name}
                </strong>
                <span>{lang === "fa" ? "سمت · نام شرکت" : item.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
