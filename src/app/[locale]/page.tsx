import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimatedSection } from "@/components/animated-section";
import { HeroSpotlight } from "@/components/hero-spotlight";
import { WorkCard } from "@/components/work-card";
import {
  isLocale,
  localize,
  siteContent,
  works
} from "@/content/site";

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
    title: locale === "en" ? "Home" : "首页",
    description: localize(siteContent.brand.intro, locale),
    openGraph: {
      title: siteContent.brand.name,
      description: localize(siteContent.home.manifesto, locale)
    }
  };
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="page-stack home-page">
      <HeroSpotlight
        kicker={siteContent.brand.name}
        headline={locale === "en" ? "photographer, artist, image diarist" : "摄影师，艺术创作者，影像记录者"}
        subhead={localize(siteContent.brand.intro, locale)}
        note={localize(siteContent.home.manifesto, locale)}
      />

      <AnimatedSection className="index-heading" delay={60}>
        <span className="eyebrow">{locale === "en" ? "Index" : "索引"}</span>
        <p>
          {locale === "en"
            ? "A selection of projects, stills, and visual essays."
            : "若干项目、静帧与影像散文的节选。"}
        </p>
      </AnimatedSection>

      <section className="work-grid work-grid-home work-grid-index">
        {works.map((work, index) => (
          <AnimatedSection key={work.slug} delay={index * 120}>
            <WorkCard locale={locale} work={work} priority={index === 0} />
          </AnimatedSection>
        ))}
      </section>

      <AnimatedSection className="artist-note artist-note-minimal" delay={110}>
        <p>
          {locale === "en"
            ? "The sequencing matters as much as the individual image. One frame leans toward another, and meaning appears in the interval."
            : "排列顺序和单张图像同样重要。一张画面向另一张倾斜，意义生长在它们之间的空隙里。"}
        </p>
      </AnimatedSection>
    </div>
  );
}
