import Link from "next/link";
import type { Locale, PageCopy } from "@/content/site";

export function SiteFooter({ locale, copy }: { locale: Locale; copy: PageCopy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-wordmark">वातेश्वरधाम</div>
          <p>श्री हनुमान लला मंदिर</p>
          <blockquote>श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।</blockquote>
        </div>
        <nav aria-label={locale === "hi" ? "त्वरित मार्ग" : "Quick links"}>
          <h2>{locale === "hi" ? "मुख्य पृष्ठ" : "Main pages"}</h2>
          {copy.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href={`/${locale}/sampark`}>{locale === "hi" ? "संपर्क" : "Contact"}</Link>
        </nav>
        <address>
          <h2>{locale === "hi" ? "संपर्क विवरण" : "Contact details"}</h2>
          <p>वातेश्वरधाम मंदिर — श्री हनुमान लला</p>
          <p>पिपरिया, जबलपुर, मध्यप्रदेश, भारत</p>
          <p>[पूरी सत्यापित डाक पता]</p>
          <p>[आधिकारिक फोन नंबर]</p>
          <p>[आधिकारिक ईमेल]</p>
        </address>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Vateshwar Dham. {locale === "hi" ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}</p>
        <p>[Designer / Studio name and link]</p>
      </div>
    </footer>
  );
}
