import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AnimatedSection } from "@/components/animated-section";
import {
  buildPath,
  getDictionary,
  getWork,
  isLocale,
  localize,
  works
} from "@/content/site";

export function generateStaticParams() {
  return [
    { locale: "en", slug: "nocturne-veil" },
    { locale: "en", slug: "glass-morning" },
    { locale: "en", slug: "after-image" },
    { locale: "zh", slug: "nocturne-veil" },
    { locale: "zh", slug: "glass-morning" },
    { locale: "zh", slug: "after-image" }
  ];
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const work = getWork(slug);

  if (!work) {
    return {};
  }

  return {
    title: localize(work.title, locale),
    description: localize(work.description, locale),
    openGraph: {
      title: localize(work.title, locale),
      description: localize(work.blurb, locale)
    }
  };
}

export default async function WorkDetailPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const work = getWork(slug);

  if (!work) {
    notFound();
  }

  const dict = getDictionary(locale);
  const nextWork =
    works[(works.findIndex((entry) => entry.slug === slug) + 1) % works.length];

  return (
    <div className="page-stack page-essay">
      <AnimatedSection className="detail-hero detail-hero-minimal">
        <Link href={buildPath(locale, "/work")} className="back-link">
          {dict.nav.backToWork}
        </Link>
        <div className="detail-meta">
          <span>{dict.common.year}</span>
          <strong>{work.year}</strong>
          <span>{dict.common.location}</span>
          <strong>{localize(work.location, locale)}</strong>
        </div>
        <h1>{localize(work.title, locale)}</h1>
        <p>{localize(work.description, locale)}</p>
        <div className="tag-row">
          {work.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </AnimatedSection>

      <section className="detail-gallery detail-gallery-minimal">
        {work.images.map((image, index) => (
          <AnimatedSection
            key={image.id}
            className={`detail-image detail-image-${image.aspect}`}
            delay={index * 100}
          >
            <div
              className="image-surface"
              style={{ background: image.tone }}
              aria-label={localize(image.alt, locale)}
              role="img"
            />
            <p>{localize(image.alt, locale)}</p>
          </AnimatedSection>
        ))}
      </section>

      <AnimatedSection className="next-project-callout">
        <span className="eyebrow">{dict.common.nextProject}</span>
        <Link href={buildPath(locale, `/work/${nextWork.slug}`)}>
          {localize(nextWork.title, locale)}
        </Link>
      </AnimatedSection>
    </div>
  );
}
