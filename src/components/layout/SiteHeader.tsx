import Link from "next/link";
import { Menu } from "lucide-react";
import type { Locale, PageCopy } from "@/content/site";

export function SiteHeader({ locale, copy }: { locale: Locale; copy: PageCopy }) {
  const otherLocale: Locale = locale === "hi" ? "en" : "hi";
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href={`/${locale}`} aria-label={locale === "hi" ? "वातेश्वरधाम मुखपृष्ठ" : "Vateshwar Dham home"}>
          <span className="brand-mark" aria-hidden="true">व</span>
          <span>
            <strong>वातेश्वरधाम</strong>
            <small>श्री हनुमान लला मंदिर</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label={locale === "hi" ? "मुख्य मार्गदर्शन" : "Primary navigation"}>
          {copy.nav.slice(0, 5).map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="locale-switch" href={`/${otherLocale}`} aria-label={locale === "hi" ? "Switch to English" : "हिन्दी में देखें"}>
            <span className={locale === "hi" ? "active" : ""}>हि</span>
            <span aria-hidden="true"> / </span>
            <span className={locale === "en" ? "active" : ""}>EN</span>
          </Link>
          <Link className="button button-small" href={`/${locale}/seva`}>{copy.headerCta}</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label={locale === "hi" ? "मार्गदर्शन खोलें" : "Open navigation"}>
            <Menu size={22} />
          </summary>
          <nav aria-label={locale === "hi" ? "मोबाइल मार्गदर्शन" : "Mobile navigation"}>
            {copy.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href={`/${locale}/sampark`}>{locale === "hi" ? "संपर्क" : "Contact"}</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
