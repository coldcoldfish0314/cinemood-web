import Link from "next/link";

import {
  Locale,
  buildPath,
  getDictionary,
  localize,
  siteContent
} from "@/content/site";

import { LanguageSwitcher } from "./language-switcher";

type SiteShellProps = {
  locale: Locale;
  children: React.ReactNode;
};

export function SiteShell({ locale, children }: SiteShellProps) {
  const dict = getDictionary(locale);

  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        {dict.nav.skip}
      </a>
      <header className="site-header">
        <Link href={buildPath(locale)} className="brand-block">
          <span className="brand-name">{siteContent.brand.name}</span>
          <span className="brand-tagline">
            {localize(siteContent.brand.tagline, locale)}
          </span>
        </Link>
        <div className="header-actions">
          <nav className="site-nav">
            {siteContent.navigation.map((item) => (
              <Link key={item.href || "root"} href={buildPath(locale, item.href)}>
                {localize(item.label, locale)}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>
      </header>
      <main id="main-content" className="page-transition">
        {children}
      </main>
      <footer className="site-footer">
        <div>
          <p>{siteContent.brand.name}</p>
          <span>{localize(siteContent.brand.intro, locale)}</span>
        </div>
        <div className="footer-socials">
          {siteContent.social.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              {item.label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
