import { notFound } from "next/navigation";
import type { Locale } from "@/content/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SevaSection } from "@/components/sections/SevaSection";
import { VolunteersSection } from "@/components/sections/VolunteersSection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { CricketCupFeature } from "@/components/sections/CricketCupFeature";
import { VriksharopanSection } from "@/components/sections/VriksharopanSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ClosingDevotionalSection } from "@/components/sections/ClosingDevotionalSection";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const typedLocale = locale as Locale;

  return (
    <>
      <HeroSection locale={typedLocale} />
      <AboutSection locale={typedLocale} />
      <SevaSection locale={typedLocale} />
      <VolunteersSection locale={typedLocale} />
      <CelebrationsSection locale={typedLocale} />
      <CricketCupFeature locale={typedLocale} />
      <VriksharopanSection locale={typedLocale} />
      <TestimonialsSection locale={typedLocale} />
      <NewsSection locale={typedLocale} />
      <LocationSection locale={typedLocale} />
      <ClosingDevotionalSection locale={typedLocale} />
    </>
  );
}
