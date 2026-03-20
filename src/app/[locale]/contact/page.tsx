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
    title: locale === "en" ? "Contact" : "联系",
    description: localize(siteContent.contact.intro, locale)
  };
}

export default async function ContactPage({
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
        <span className="eyebrow">{locale === "en" ? "Contact" : "联系"}</span>
        <h1>{locale === "en" ? "Contact / Inquiries" : "联系 / 合作"}</h1>
        <p>{localize(siteContent.contact.intro, locale)}</p>
      </AnimatedSection>

      <section className="contact-grid contact-grid-essay">
        {siteContent.contact.cards.map((card, index) => (
          <AnimatedSection key={card.value} delay={index * 100}>
            {card.href === "#" ? (
              <div className="contact-card">
                <span>{localize(card.label, locale)}</span>
                <strong>{card.value}</strong>
              </div>
            ) : (
              <a
                className="contact-card"
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={card.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span>{localize(card.label, locale)}</span>
                <strong>{card.value}</strong>
              </a>
            )}
          </AnimatedSection>
        ))}
      </section>

      <AnimatedSection className="contact-note" delay={120}>
        <p>
          {locale === "en"
            ? "For commissions, mention the scope, city, schedule, and any reference moodboards to help shape the first reply."
            : "如果是合作邀约，欢迎附上项目范围、城市、时间安排和参考 moodboard，方便更快进入沟通。"}
        </p>
      </AnimatedSection>
    </div>
  );
}
