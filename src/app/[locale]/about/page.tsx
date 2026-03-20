import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimatedSection } from "@/components/animated-section";
import { isLocale, localize, siteContent } from "@/content/site";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  return {
    title: locale === "en" ? "About" : "关于",
    description: localize(siteContent.about.heading, locale)
  };
}

export default async function AboutPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="page-stack page-essay">
      <AnimatedSection className="section-heading section-heading-wide section-heading-essay">
        <span className="eyebrow">{locale === "en" ? "About" : "关于"}</span>
        <h1>{locale === "en" ? "Artist statement" : "艺术家陈述"}</h1>
      </AnimatedSection>

      <section className="about-grid about-grid-essay">
        <AnimatedSection className="about-copy about-copy-essay">
          {siteContent.about.body.map((paragraph) => (
            <p key={paragraph.en}>{localize(paragraph, locale)}</p>
          ))}
        </AnimatedSection>
        <AnimatedSection className="about-panel about-panel-essay" delay={100}>
          <div className="about-portrait" />
          <div className="about-metrics">
            {siteContent.about.metrics.map((metric) => (
              <div key={metric.value} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{localize(metric.label, locale)}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
