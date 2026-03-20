"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Locale, locales } from "@/content/site";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [, , ...segments] = pathname.split("/");
  const suffix = segments.length > 0 ? `/${segments.join("/")}` : "";

  return (
    <div className="language-switcher" aria-label={locale === "en" ? "Language switcher" : "语言切换"}>
      {locales.map((target) => (
        <Link
          key={target}
          href={`/${target}${suffix}`}
          className={target === locale ? "is-active" : ""}
        >
          {target.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
