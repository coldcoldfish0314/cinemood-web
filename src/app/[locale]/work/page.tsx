import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimatedSection } from "@/components/animated-section";
import { WorkCard } from "@/components/work-card";
import { isLocale, localize, siteContent, works } from "@/content/site";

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
    title: locale === "en" ? "Work" : "作品",
    description:
      locale === "en"
        ? "Selected photography series spanning portraiture, editorial narratives, and cinematic documentary moments."
        : "涵盖肖像、编辑叙事与电影感纪实片段的摄影系列。"
  };
}

export default async function WorkPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="page-stack">
      <AnimatedSection className="section-heading section-heading-wide">
        <span className="eyebrow">{localize(siteContent.home.featuredLabel, locale)}</span>
        <h1>{locale === "en" ? "An archive of scenes, scraps, and returns." : "一个由场景、碎片与回声构成的档案。"}</h1>
        <p>{locale === "en" ? "These works are not arranged as products. They sit here like stills torn from different nights, held together by atmosphere and memory." : "这些作品并不是以“产品”的方式被陈列，而像从不同夜晚撕下来的静帧，被氛围与记忆串在一起。"}</p>
      </AnimatedSection>

      <section className="work-grid work-grid-archive">
        {works.map((work, index) => (
          <AnimatedSection key={work.slug} delay={index * 90}>
            <WorkCard locale={locale} work={work} />
          </AnimatedSection>
        ))}
      </section>
    </div>
  );
}
