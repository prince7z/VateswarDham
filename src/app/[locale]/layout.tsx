import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getPageCopy, type Locale } from "@/content/site";

export function generateStaticParams() {
  return [{ locale: "hi" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") return {};
  const copy = getPageCopy(locale);
  return {
    title: locale === "hi" ? "वातेश्वरधाम" : "Vateshwar Dham",
    description: copy.hero.copy,
    alternates: {
      canonical: `/${locale}`,
      languages: { hi: "/hi", en: "/en", "x-default": "/hi" },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const copy = getPageCopy(locale as Locale);
  return (
    <>
      <SiteHeader locale={locale as Locale} copy={copy} />
      <main id="main-content">{children}</main>
      <SiteFooter locale={locale as Locale} copy={copy} />
    </>
  );
}
