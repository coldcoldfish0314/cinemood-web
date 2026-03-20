import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale, localize, siteContent } from "@/content/site";
import { SiteShell } from "@/components/site-shell";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "zh" }];
}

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
    description: localize(siteContent.brand.description, locale),
    openGraph: {
      title: siteContent.brand.name,
      description: localize(siteContent.brand.description, locale),
      locale: locale === "en" ? "en_US" : "zh_CN"
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <SiteShell locale={locale}>{children}</SiteShell>
  );
}
