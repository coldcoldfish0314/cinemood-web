import Link from "next/link";

import {
  Locale,
  WorkEntry,
  buildPath,
  getDictionary,
  localize
} from "@/content/site";

type WorkCardProps = {
  locale: Locale;
  work: WorkEntry;
  priority?: boolean;
};

export function WorkCard({ locale, work, priority = false }: WorkCardProps) {
  const dict = getDictionary(locale);

  return (
    <Link
      href={buildPath(locale, `/work/${work.slug}`)}
      className={`work-card ${priority ? "is-priority" : ""}`}
    >
      <div className="work-card-media" style={{ background: work.coverTone }}>
        <div className="work-card-glow" />
      </div>
      <div className="work-card-copy">
        <div className="work-card-line">
          <h3>{localize(work.title, locale)}</h3>
          <span className="work-card-meta">
            {work.year} / {localize(work.location, locale)}
          </span>
        </div>
        <p>{localize(work.blurb, locale)}</p>
        <span className="work-card-link">{dict.common.explore}</span>
      </div>
    </Link>
  );
}
